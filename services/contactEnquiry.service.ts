import { getSanityWriteClient } from "@/lib/sanity/writeClient";
import {
  CONTACT_COORDINATOR_ID,
  GET_CONTACT_RETENTION_STATE,
  PROTECTED_CONTACT_PREFIX,
} from "@/lib/sanity/queries/contactEnquiry.queries";
import type {
  ContactCoordinatorState,
  ContactEnquiryListItem,
  ValidatedContactEnquiry,
} from "@/types/contactEnquiry.types";

if (typeof window !== "undefined") {
  throw new Error(
    "services/contactEnquiry.service.ts must only be used on the server."
  );
}

export const MAX_CONTACT_ENQUIRIES = 15;

const COORDINATOR_DOC_TYPE = "contactEnquiryCoordinator";
const MAX_CONCURRENCY_RETRIES = 6;

interface RetentionQueryResponse {
  coordinator: ContactCoordinatorState | null;
  enquiries: ContactEnquiryListItem[];
}

function isRevisionConflictError(error: unknown): boolean {
  if (typeof error !== "object" || error === null) return false;
  const candidate = error as {
    statusCode?: number;
    response?: { statusCode?: number };
    message?: string;
  };
  if (
    candidate.statusCode === 409 ||
    candidate.response?.statusCode === 409
  ) {
    return true;
  }
  return (
    typeof candidate.message === "string" &&
    candidate.message.toLowerCase().includes("revision")
  );
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function createContactEnquiryWithRetention(
  payload: ValidatedContactEnquiry
): Promise<void> {
  const writeClient = getSanityWriteClient();

  for (let attempt = 0; attempt < MAX_CONCURRENCY_RETRIES; attempt += 1) {
    const state = await writeClient.fetch<RetentionQueryResponse>(
      GET_CONTACT_RETENTION_STATE,
      {
        coordinatorId: CONTACT_COORDINATOR_ID,
        idPrefix: PROTECTED_CONTACT_PREFIX,
      },
      { cache: "no-store" }
    );

    if (!state.coordinator) {
      await writeClient.createIfNotExists(
        {
          _id: CONTACT_COORDINATOR_ID,
          _type: COORDINATOR_DOC_TYPE,
          totalWrites: 0,
        },
        { visibility: "sync" }
      );
      continue;
    }

    const maxRetainedBeforeInsert = MAX_CONTACT_ENQUIRIES - 1;
    const excessCount = Math.max(
      0,
      state.enquiries.length - maxRetainedBeforeInsert
    );

    const idsToDelete = state.enquiries
      .slice(0, excessCount)
      .map((doc) => doc._id)
      .filter(
        (id) =>
          id.startsWith(PROTECTED_CONTACT_PREFIX) &&
          id !== CONTACT_COORDINATOR_ID
      );

    const newEnquiryId = `${PROTECTED_CONTACT_PREFIX}${crypto.randomUUID()}`;

    const transaction = writeClient
      .transaction()
      .patch(CONTACT_COORDINATOR_ID, (patch) =>
        patch
          .ifRevisionId(state.coordinator!._rev)
          .set({ lastSubmittedAt: new Date().toISOString() })
          .inc({ totalWrites: 1 })
      )
      .create({
        _id: newEnquiryId,
        _type: "contactEnquiry",
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        message: payload.message,
      });

    for (const id of idsToDelete) {
      transaction.delete(id);
    }

    try {
      await transaction.commit({ visibility: "sync" });
      return;
    } catch (error) {
      if (isRevisionConflictError(error) && attempt < MAX_CONCURRENCY_RETRIES - 1) {
        await sleep(40 + Math.floor(Math.random() * 80));
        continue;
      }
      throw error;
    }
  }

  throw new Error(
    "Concurrent contact submission retry limit exceeded while saving enquiry."
  );
}
