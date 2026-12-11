export const GET_ALL_CATEGORIES = `
  *[
    _type == "category" &&
    isActive == true
  ] | order(displayOrder asc) {
    _id,
    name,
    "slug": slug.current,
    description,
    image,
    displayOrder,
    isActive
  }
`

export const GET_CATEGORY_NOTE_PROFILES = `
  *[
    _type == "category" &&
    isActive == true &&
    defined(slug.current)
  ] | order(displayOrder asc) {
    _id,
    name,
    "slug": slug.current,
    image,
    displayOrder
  }
`