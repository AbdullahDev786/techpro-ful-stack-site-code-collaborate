import { API_BASE } from "../config/api"

export const getServices = async () => {
  const res = await fetch(`${API_BASE}/services`)
  if (!res.ok) throw new Error("Failed to fetch services")
  return res.json()
}
