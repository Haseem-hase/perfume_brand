export const GET_FIND_YOUR_SCENT_PERFUMES = `
  *[
    _type == "findYourScentPerfume" &&
    isActive == true &&
    defined(image.asset)
  ] | order(displayOrder asc, _id asc) {
    _id,
    name,
    image,
    glow,
    "perfumeSlug": select(
      perfume->isActive == true &&
      perfume->category->isActive == true &&
      defined(perfume->slug.current) => perfume->slug.current,
      null
    ),
    displayOrder,
    isActive
  }
`
