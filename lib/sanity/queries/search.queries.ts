export const SEARCH_PERFUMES_QUERY = `
  *[
    _type == "perfumeCollection" &&
    isActive == true &&
    category->isActive == true &&
    defined(slug.current) &&
    defined(category->slug.current) &&
    (
      lower(name) == $exactLower ||
      string::startsWith(lower(name), $exactLower) ||
      name match $matchPatterns ||
      category->name match $matchPatterns ||
      shortDescription match $matchPatterns ||
      longDescription match $matchPatterns ||
      tabsContent.ingredients.subtitle match $matchPatterns ||
      tabsContent.ingredients.additionalInfo match $matchPatterns ||
      tabsContent.ingredients.sections[].heading match $matchPatterns ||
      tabsContent.ingredients.sections[].content match $matchPatterns ||
      ($mappedGender != null && gender == $mappedGender) ||
      gender match $matchPatterns
    )
  ] | score(
    boost(name match $exactLower, 100),
    boost(name match $prefixPattern, 50),
    boost(name match $matchPatterns, 25),
    boost(gender match $matchPatterns, 10),
    boost(shortDescription match $matchPatterns, 5),
    boost(longDescription match $matchPatterns, 2),
    boost(tabsContent.ingredients.subtitle match $matchPatterns, 2),
    boost(tabsContent.ingredients.additionalInfo match $matchPatterns, 2),
    boost(tabsContent.ingredients.sections[].heading match $matchPatterns, 2),
    boost(tabsContent.ingredients.sections[].content match $matchPatterns, 2)
  ) | order(_score desc, displayOrder asc, name asc) [0...24] {
    _id,
    _score,
    displayOrder,
    name,
    "slug": slug.current,
    category->{
      _id,
      name,
      "slug": slug.current
    },
    gender,
    mainImage,
    "defaultVariant": variants[0]{
      _key,
      size,
      price,
      originalPrice
    }
  }
`;

export const SEARCH_CATEGORIES_QUERY = `
  *[
    _type == "category" &&
    isActive == true &&
    defined(slug.current) &&
    (
      lower(name) == $exactLower ||
      string::startsWith(lower(name), $exactLower) ||
      name match $matchPatterns ||
      description match $matchPatterns
    )
  ] | score(
    boost(name match $exactLower, 100),
    boost(name match $prefixPattern, 50),
    boost(name match $matchPatterns, 25),
    boost(description match $matchPatterns, 5)
  ) | order(_score desc, displayOrder asc, name asc) [0...4] {
    _id,
    name,
    "slug": slug.current,
    description
  }
`;
