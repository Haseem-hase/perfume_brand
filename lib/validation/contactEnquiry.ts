import type {
  ContactEnquiryFieldErrors,
  ValidatedContactEnquiry,
} from "@/types/contactEnquiry.types";

export const NAME_MIN_LENGTH = 2;
export const NAME_MAX_LENGTH = 100;
export const EMAIL_MAX_LENGTH = 254;
export const PHONE_MIN_DIGITS = 7;
export const PHONE_MAX_DIGITS = 15;
export const PHONE_MAX_LENGTH = 30;
export const MESSAGE_MAX_LENGTH = 2000;

const ALLOWED_KEYS = new Set(["name", "email", "phone", "message", "website"]);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_FORMAT_REGEX = /^\+?[\d\s().-]+$/;

export type ValidationResult =
  | {
      valid: true;
      data: ValidatedContactEnquiry;
      isBot: boolean;
    }
  | {
      valid: false;
      error: string;
      fieldErrors: ContactEnquiryFieldErrors;
    };

function readStringField(value: unknown): string | null {
  return typeof value === "string" ? value.trim() : null;
}

export function validateContactInput(input: unknown): ValidationResult {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return {
      valid: false,
      error: "Invalid request payload.",
      fieldErrors: {},
    };
  }

  const record = input as Record<string, unknown>;
  for (const key of Object.keys(record)) {
    if (!ALLOWED_KEYS.has(key)) {
      return {
        valid: false,
        error: "Unexpected field in request payload.",
        fieldErrors: {},
      };
    }
  }

  if (record.website !== undefined && typeof record.website !== "string") {
    return {
      valid: false,
      error: "Invalid request payload.",
      fieldErrors: {},
    };
  }

  const honeypot =
    typeof record.website === "string" ? record.website.trim() : "";
  if (honeypot.length > 0) {
    return {
      valid: true,
      data: { name: "", email: "", phone: "", message: "" },
      isBot: true,
    };
  }

  const fieldErrors: ContactEnquiryFieldErrors = {};

  const name = readStringField(record.name);
  if (!name) {
    fieldErrors.name = "Please enter your name.";
  } else if (name.length < NAME_MIN_LENGTH) {
    fieldErrors.name = `Name must be at least ${NAME_MIN_LENGTH} characters.`;
  } else if (name.length > NAME_MAX_LENGTH) {
    fieldErrors.name = `Name must be at most ${NAME_MAX_LENGTH} characters.`;
  }

  const email = readStringField(record.email);
  if (!email) {
    fieldErrors.email = "Please enter your email address.";
  } else if (email.length > EMAIL_MAX_LENGTH || !EMAIL_REGEX.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  const phone = readStringField(record.phone);
  if (!phone) {
    fieldErrors.phone = "Please enter your phone number.";
  } else {
    const digitsOnly = phone.replace(/\D/g, "");
    if (
      phone.length > PHONE_MAX_LENGTH ||
      !PHONE_FORMAT_REGEX.test(phone) ||
      digitsOnly.length < PHONE_MIN_DIGITS ||
      digitsOnly.length > PHONE_MAX_DIGITS
    ) {
      fieldErrors.phone =
        "Please enter a valid phone number (7 to 15 digits).";
    }
  }

  const message = readStringField(record.message);
  if (!message) {
    fieldErrors.message = "Please enter your message.";
  } else if (message.length > MESSAGE_MAX_LENGTH) {
    fieldErrors.message = `Message must be at most ${MESSAGE_MAX_LENGTH} characters.`;
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      valid: false,
      error: "Please check the highlighted fields and try again.",
      fieldErrors,
    };
  }

  return {
    valid: true,
    isBot: false,
    data: {
      name: name!,
      email: email!,
      phone: phone!,
      message: message!,
    },
  };
}
