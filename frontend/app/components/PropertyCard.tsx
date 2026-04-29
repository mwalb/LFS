import Link from "next/link"
import { Property } from "../Types/property"

type Props = {
  property: Property
}

export default function PropertyCard({ property }: Props) {
 
  return (
    
    <Link href={`/properties/${property.id}`}>
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition cursor-pointer">

        <img
          src={property.image}
          className="w-full h-48 sm:h-56 object-cover"
        />

        <div className="p-4 sm:p-5">

          <h2 className="text-lg sm:text-xl font-semibold">
            {property.title}
          </h2>

          <p className="text-gray-500 text-sm sm:text-base">
            {property.location}
          </p>

          <p className="text-blue-600 font-bold text-lg  mt-2">
            ${property.price}
          </p>

        </div>

      </div>
    </Link>
  )
}