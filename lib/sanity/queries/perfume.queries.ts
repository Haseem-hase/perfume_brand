const VARIANT_PROJECTION = `{
  _key,
  size,
  price,
  originalPrice
}`

const CATEGORY_PROJECTION = `{
  _id,
  name,
  "slug": slug.current
}`

const TAB_PROJECTION = `{
  title,
  subtitle,
  "sections": coalesce(sections[]{
    _key,
    heading,
    content
  }, []),
  additionalInfo
}`

const PERFUME_CARD_FIELDS = `
  _id,
  name,
  "slug": slug.current,
  category->${CATEGORY_PROJECTION},
  gender,
  shortDescription,
  mainImage,
  hoverImage,
  "defaultVariant": variants[0]${VARIANT_PROJECTION},
  "rating": coalesce(rating, 0),
  "reviews": coalesce(reviews, 0),
  displayOrder,
  isActive
`

const PUBLIC_PERFUME_FILTER = `
  _type == "perfumeCollection" &&
  isActive == true &&
  category->isActive == true &&
  defined(slug.current) &&
  defined(category->slug.current)
`

export const GET_ALL_PERFUMES = `
  *[${PUBLIC_PERFUME_FILTER}]
  | order(displayOrder asc, name asc) {
    ${PERFUME_CARD_FIELDS}
  }
`

export const GET_PERFUMES_BY_CATEGORY = `
  *[
    ${PUBLIC_PERFUME_FILTER} &&
    category->slug.current == $categorySlug
  ]
  | order(displayOrder asc, name asc) {
    ${PERFUME_CARD_FIELDS}
  }
`

export const GET_FILTERED_PERFUMES = `
  *[
    ${PUBLIC_PERFUME_FILTER} &&
    ($categorySlug == null || category->slug.current == $categorySlug) &&
    ($gender == null || gender == $gender)
  ]
  | order(displayOrder asc, name asc) {
    ${PERFUME_CARD_FIELDS}
  }
`

export const GET_PERFUME_DETAILS = `
  *[
    ${PUBLIC_PERFUME_FILTER} &&
    slug.current == $slug
  ][0] {
    ${PERFUME_CARD_FIELDS},
    "breadcrumbLabel": coalesce(breadcrumbLabel, name),
    "longDescription": coalesce(longDescription, shortDescription),
    "variants": coalesce(variants[]${VARIANT_PROJECTION}, []),
    "images": ([mainImage] + coalesce(images, []))[defined(asset._ref)],
    tabImage,
    "tabsContent": {
      "about": select(defined(tabsContent.about) => tabsContent.about${TAB_PROJECTION}, null),
      "ingredients": select(defined(tabsContent.ingredients) => tabsContent.ingredients${TAB_PROJECTION}, null),
      "reviews": select(defined(tabsContent.reviews) => tabsContent.reviews${TAB_PROJECTION}, null),
      "directionsForUse": select(defined(tabsContent.directionsForUse) => tabsContent.directionsForUse${TAB_PROJECTION}, null)
    },
    "relatedProducts": coalesce(
      (relatedProducts[]->)[
        ${PUBLIC_PERFUME_FILTER} &&
        _id != ^._id
      ]{
        ${PERFUME_CARD_FIELDS}
      },
      []
    )
  }
`

export const GET_PERFUME_SLUGS = `
  *[${PUBLIC_PERFUME_FILTER}] {
    "slug": slug.current
  }
`
