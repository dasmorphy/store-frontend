import { apiFetch } from "../../middleware/apiFetch";

const API_BASE_URL = import.meta.env.VITE_API_URL;


export const loginUser = async (payload: any): Promise<any> => {
  const url = `${API_BASE_URL}/login`;
  
    const response = await apiFetch(url, {
      method: "POST",
      body: JSON.stringify(payload),
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();
  
    if (!response.ok) {
      throw data;
    }
  
    return data;
};