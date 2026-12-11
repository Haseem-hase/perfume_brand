export const GET_CATEGORY_BENTO_CARDS = `
  *[
    _type == "categoryBentoCard" &&
    isActive == true &&
    perfume->isActive == true &&
    perfume->category->isActive == true &&
    defined(perfume->slug.current) &&
    defined(image.asset)
  ] | order(displayOrder asc, _id asc) [0...2] {
    _id,
    title,
    image,
    "perfumeSlug": perfume->slug.current,
    displayOrder,
    isActive
  }
`
