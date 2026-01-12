import { apiFetch } from "../../middleware/apiFetch";
import type { Product } from "../../models/Product";

const API_BASE_URL = import.meta.env.VITE_API_URL;


export const getAllProducts = async (): Promise<Product[]> => {
  const url = `${API_BASE_URL}/product`;

  const response = await apiFetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  console.log(response)
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      `Error al obtener productos: ${response.status} - ${JSON.stringify(errorData)}`
    );
  }
  return response.json();
};

export const createProductStore = async (payload: any): Promise<any> => {
  const url = `${API_BASE_URL}/product-store`;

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

export const createProduct = async (payload: any): Promise<any> => {
  const url = `${API_BASE_URL}/product`;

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


export const createStore = async (payload: any): Promise<any> => {
  const url = `${API_BASE_URL}/store`;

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

export const getAllProductStore = async (): Promise<any> => {
  const url = `${API_BASE_URL}/product-store`;

  const response = await apiFetch(url, {
    method: "GET",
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

export const stockProductStore = async (payload: any): Promise<any> => {
  const url = `${API_BASE_URL}/restock-product-store`;

  const response = await apiFetch(url, {
    method: "PUT",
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

export const sellProductStore = async (payload: any): Promise<any> => {
  const url = `${API_BASE_URL}/sell-product-store`;

  const response = await apiFetch(url, {
    method: "PUT",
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