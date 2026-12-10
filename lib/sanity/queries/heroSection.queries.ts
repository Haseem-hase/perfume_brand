export const GET_HERO_BANNERS = `
  *[
    _type == "heroSection" &&
    isActive == true &&
    defined(image.asset)
  ] | order(displayOrder asc, _id asc) {
    _id,
    image,
    displayOrder,
    isActive
  }
`
