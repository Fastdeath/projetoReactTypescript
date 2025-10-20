import { supabase } from "@/lib/supabase";

export type Product = {
  product_id: string;
  name: string;
  description: string;
  price: number;
  stock_quantity: number;
  category: string;
  image_url: string;
  created_at: string;
};

export type Service = {
  service_id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image_url: string;
  created_at: string;
};

async function getAllProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*");

  if (error) {
    console.error("Erro ao buscar produtos:", error);
    throw error;
  }

  return data || [];
}

async function getProductById(id: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("product_id", id)
    .single();

  if (error) {
    console.error("Erro ao buscar produto:", error);
    throw error;
  }

  return data;
}

async function getAllServices(): Promise<Service[]> {
  const { data, error } = await supabase
    .from("services")
    .select("*");

  if (error) {
    console.error("Erro ao buscar serviços:", error);
    throw error;
  }

  return data || [];
}

async function getServiceById(id: string): Promise<Service | null> {
  const { data, error } = await supabase
    .from("services")
    .select("*")
    .eq("service_id", id)
    .single();

  if (error) {
    console.error("Erro ao buscar serviço:", error);
    throw error;
  }

  return data;
}

export const itemService = {
  getAllProducts,
  getProductById,
  getAllServices,
  getServiceById,
};
