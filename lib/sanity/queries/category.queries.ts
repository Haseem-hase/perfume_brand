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