export enum FilterStatus {
    AVAILABLE = "Disponível",
    UNAVAILABLE = "Indisponível",
    
}

export interface Product {
    product_id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    stock_quantity: number; 
    image_url?: string;
}

export interface Service {
    service_id: string;
    name: string;
    description: string;
    price: number;
    
}

// Dados de Exemplo 
const MOCK_PRODUCTS: Product[] = [
  
    { product_id: "p1", name: "Mesa de canto / lateral em madeira", description: "Ideal para sua sala", price: 539.90, category:"moveis", stock_quantity: 10, image_url: "cadeira.png"},
    { product_id: "p2", name: "Cadeira", description: "Design moderno e elegante", price: 149.99, category:"moveis", stock_quantity: 10 }, 
    { product_id: "p3", name: "Escrivaninha", description: "Funcional e elegante, esta escrivaninha foi desenvolvida para quem busca praticidade sem abrir mão do design.", price: 400.00, category:"moveis", stock_quantity: 10},
];

const MOCK_SERVICES: Service[] = [
    { service_id: "s1", name: "Montagem", description: "Montagem para seu móvel", price: 120.00 },
];

export const itemService = {
    // Simula a busca de todos os produtos
    async getAllProducts(): Promise<Product[]> {
        await new Promise(resolve => setTimeout(resolve, 500));
        return MOCK_PRODUCTS;
    },

    // Simula a busca de todos os serviços
    async getAllServices(): Promise<Service[]> {
        await new Promise(resolve => setTimeout(resolve, 500));
        return MOCK_SERVICES;
    },
};