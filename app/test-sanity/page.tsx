import { Suspense } from 'react'
import { getAllCategories } from '@/services/category.service'
import { urlFor } from '@/lib/sanity/image'

async function CategoryData() {
  const categories = await getAllCategories()

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
      {categories.map((category) => (
        <div key={category._id}>
          {category.image?.asset && (
            <img
              src={urlFor(category.image)
                .width(500)
                .auto('format')
                .url()}
              alt={category.image.altText || category.name}
              className="w-full aspect-square object-cover"
            />
          )}

          <h2 className="text-xl font-bold capitalize mt-3">
            {category.name}
          </h2>

          <p>{category.description}</p>
        </div>
      ))}
    </div>
  )
}

export default function TestSanityPage() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        Sanity Connection Test
      </h1>

      <Suspense fallback={<p>Loading categories...</p>}>
        <CategoryData />
      </Suspense>
    </div>
  )
}