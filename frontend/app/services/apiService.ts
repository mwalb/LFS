import { Property } from "../Types/property"

const BASE_URL = "http://127.0.0.1:8000/api"

export async function getProperties(): Promise<Property[]> {
  const res = await fetch(`${BASE_URL}/properties/`)

  if (!res.ok) {
    throw new Error("Failed to fetch properties")
  }

  return res.json()
}

export async function getProperty(id: string): Promise<Property> {

  const res = await fetch(`${BASE_URL}/properties/${id}/`, {
    cache: "no-store"
  })

  if (!res.ok) {
    throw new Error("Property not found")
  }

  return res.json()
}


export async function getFeaturedProperties(): Promise<Property[]> {

  const res = await fetch(`${BASE_URL}/properties/?is_featured=true`)

  if (!res.ok) {
    throw new Error("Failed to fetch featured properties")
  }

  return res.json()
}