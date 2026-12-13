import { NextResponse, type NextRequest } from "next/server";
import { validateContactInput } from "@/lib/validation/contactEnquiry";
import { createContactEnquiryWithRetention } from "@/services/contactEnquiry.service";
import type {
  ContactApiErrorResponse,
  ContactApiSuccessResponse,
} from "@/types/contactEnquiry.types";

const MAX_BODY_BYTES = 16 * 1024;
const SUCCESS_MESSAGE =
  "Thank you for contacting us! Our team will get back to you soon.";
const GENERIC_ERROR_MESSAGE =
  "Unable to submit your enquiry. Please try again later.";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
};

function jsonError(
  status: number,
  body: ContactApiErrorResponse
): NextResponse<ContactApiErrorResponse> {
  return NextResponse.json(body, { status, headers: NO_STORE_HEADERS });
}

export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonError(415, {
      success: false,
      error: "Content-Type must be application/json.",
    });
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const contentLength = Number(contentLengthHeader);
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return jsonError(413, {
        success: false,
        error: "Request body is too large.",
      });
    }
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return jsonError(400, {
      success: false,
      error: "Unable to read request body.",
    });
  }

  if (new TextEncoder().encode(rawBody).length > MAX_BODY_BYTES) {
    return jsonError(413, {
      success: false,
      error: "Request body is too large.",
    });
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawBody);
  } catch {
    return jsonError(400, {
      success: false,
      error: "Malformed JSON request body.",
    });
  }

  const validation = validateContactInput(parsedBody);
  if (!validation.valid) {
    return jsonError(400, {
      success: false,
      error: validation.error,
      fieldErrors: validation.fieldErrors,
    });
  }

  if (validation.isBot) {
    const botResponse: ContactApiSuccessResponse = {
      success: true,
      message: SUCCESS_MESSAGE,
    };
    return NextResponse.json(botResponse, {
      status: 200,
      headers: NO_STORE_HEADERS,
    });
  }

  try {
    await createContactEnquiryWithRetention(validation.data);

    const successResponse: ContactApiSuccessResponse = {
      success: true,
      message: SUCCESS_MESSAGE,
    };
    return NextResponse.json(successResponse, {
      status: 201,
      headers: NO_STORE_HEADERS,
    });
  } catch {
    console.error("Contact enquiry submission failed.");
    return jsonError(500, {
      success: false,
      error: GENERIC_ERROR_MESSAGE,
    });
  }
}
