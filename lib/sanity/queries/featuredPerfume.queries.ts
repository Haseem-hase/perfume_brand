const FEATURED_PERFUME_FILTER = `
  isActive == true &&
  perfume->isActive == true &&
  perfume->category->isActive == true &&
  defined(perfume->slug.current)
`

const FEATURED_PERFUME_FIELDS = `
  "_id": perfume->_id,
  "slug": perfume->slug.current,
  "name": perfume->name,
  "price": perfume->variants[0].price,
  "mainImage": perfume->mainImage,
  "hoverImage": perfume->hoverImage,
  displayOrder,
  isActive
`

const RATING_FIELDS = `
  "rating": coalesce(perfume->rating, 0),
  "reviews": coalesce(perfume->reviews, 0)
`

export const GET_POPULAR_PRODUCTS = `
  *[
    _type == "popularProduct" &&
    ${FEATURED_PERFUME_FILTER}
  ]
  | order(
      displayOrder asc,
      perfume->name asc,
      _id asc
    ) {
    ${FEATURED_PERFUME_FIELDS},
    "shortDescription": perfume->shortDescription
  }
`

export const GET_BEST_SELLERS = `
  *[
    _type == "bestSeller" &&
    ${FEATURED_PERFUME_FILTER}
  ]
  | order(
      displayOrder asc,
      perfume->name asc,
      _id asc
    )[0...4] {
    ${FEATURED_PERFUME_FIELDS},
    ${RATING_FIELDS}
  }
`

export const GET_SIGNATURE_FAVORITES = `
  *[
    _type == "signatureFavorite" &&
    ${FEATURED_PERFUME_FILTER}
  ]
  | order(
      displayOrder asc,
      perfume->name asc,
      _id asc
    )
  [0...3] {
    ${FEATURED_PERFUME_FIELDS},
    ${RATING_FIELDS}
  }
`
