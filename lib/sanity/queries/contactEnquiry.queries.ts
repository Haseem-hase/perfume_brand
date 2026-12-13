export const PROTECTED_CONTACT_PREFIX = "contactEnquiries.";
export const CONTACT_COORDINATOR_ID = "contactEnquiries.coordinator";

export const GET_CONTACT_RETENTION_STATE = `{
  "coordinator": *[_id == $coordinatorId][0] {
    _id,
    _rev
  },
  "enquiries": *[
    _type == "contactEnquiry" &&
    string::startsWith(_id, $idPrefix) &&
    _id != $coordinatorId
  ] | order(_createdAt asc, _id asc) {
    _id,
    _createdAt
  }
}`;
