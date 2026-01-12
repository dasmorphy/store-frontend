import { apiFetch } from "../../middleware/apiFetch";
import type { Store } from "../../models/Store";

const API_BASE_URL = import.meta.env.VITE_API_URL;


export const getAllStores = async (): Promise<Store[]> => {
  const url = `${API_BASE_URL}/store`;

  const response = await apiFetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      `Error al obtener locales: ${response.status} - ${JSON.stringify(errorData)}`
    );
  }
  return response.json();
};