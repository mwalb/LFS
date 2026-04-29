import { getProperties } from "../services/apiService"
import PropertyCard from "../components/PropertyCard"
import { Property } from "../Types/property"

export default async function PropertiesPage() {

  const properties: Property[] = await getProperties()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

      {/* TITLE */}
      <h1 className="text-2xl sm:text-3xl font-bold mb-6">
        Properties
      </h1>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}

      </div>

    </div>
  )
}