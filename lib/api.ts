export async function fetchCars() {
  const res = await fetch("http://localhost:5001/api/cars")
  if (!res.ok) throw new Error("Failed to fetch cars")
  return res.json()
}