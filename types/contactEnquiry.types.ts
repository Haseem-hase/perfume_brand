export interface ContactEnquiryPayload {
  name: string;
  email: string;
  phone: string;
  message: string;
  website?: string;
}

export interface ValidatedContactEnquiry {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface StoredContactEnquiry {
  _id: string;
  _type: "contactEnquiry";
  _createdAt?: string;
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface ContactEnquiryListItem {
  _id: string;
  _createdAt: string;
}

export interface ContactCoordinatorState {
  _id: string;
  _rev: string;
}

export type ContactEnquiryFieldErrors = Partial<
  Record<keyof ValidatedContactEnquiry, string>
>;

export interface ContactApiSuccessResponse {
  success: true;
  message: string;
}

export interface ContactApiErrorResponse {
  success: false;
  error: string;
  fieldErrors?: ContactEnquiryFieldErrors;
}
