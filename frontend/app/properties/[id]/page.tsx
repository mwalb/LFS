import { getProperty } from "@/app/services/apiService"
import { Property } from "@/app/Types/property"

type Props = {
  params: {
    id: string
  }
}


export default async function PropertyDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params


  const property = await getProperty(id)
  

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

      {/* IMAGE */}
      <img
        src={property.image}
        className="w-full h-64 sm:h-96 object-cover rounded-xl"
      />

      {/* TITLE */}
      <h1 className="text-2xl sm:text-3xl font-bold mt-4">
        {property.title}
      </h1>

      {/* LOCATION */}
      <p className="text-gray-500 text-sm sm:text-base mt-2">
        {property.location}
      </p>

      {/* PRICE */}
      <p className="text-blue-600 text-xl sm:text-2xl font-bold mt-4">
        ${property.price}
      </p>

      {/* DESCRIPTION */}
      <p className="text-gray-700 mt-4 text-sm sm:text-base leading-relaxed">
        {property.description}
      </p>

    </div>
    
  )
}