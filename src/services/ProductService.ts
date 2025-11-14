import { FilterStatus } from '@/Types/FilterStatus';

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
  
    { product_id: "p1", name: "Mesa de canto / lateral em madeira", description: "Ideal para sua sala.", price: 539.90, category:"moveis", stock_quantity: 10, image_url: "cadeira.png"},
    { product_id: "p2", name: "Cadeira", description: "Design moderno e elegante.", price: 149.99, category:"moveis", stock_quantity: 10 }, 
    { product_id: "p3", name: "Escrivaninha", description: "Funcional e elegante, esta escrivaninha foi desenvolvida para quem busca praticidade sem abrir mão do design.", price: 400.00, category:"moveis", stock_quantity: 10},
    { product_id: "p4", name: "Cadeira de paletes", description: "Cadeira com design simples com aparência rústica.", price: 100.00, category:"moveis", stock_quantity: 10, image_url: "https://i.pinimg.com/1200x/33/58/1d/33581d9e1fd2ecfe4ecefea829b9d93a.jpg" },
    { product_id: "p5", name: "Mesa de paletes", description: "Mesa com design simples com aparência rústica.", price: 150.00, category:"moveis", stock_quantity: 10, image_url: "https://i.pinimg.com/736x/e1/3a/4b/e13a4ba1e3f274b2656a991dfc070af6.jpg" },
    { product_id: "p6", name: "Elefante de madeira", description: "Balanço infantil, divertido e com design encantador.", price: 450.00, category:"Brinquedos", stock_quantity: 10, image_url: "https://i.pinimg.com/736x/93/ad/15/93ad1545f8006c57e5d1a153a2b9a7c0.jpg" },
    { product_id: "p7", name: "Carrinho de rolimã", description: "Carrinho de rolimã de madeira robusto, divertido e pronto para uso.", price: 450.00, category:"Brinquedos", stock_quantity: 10, image_url: "https://i.pinimg.com/1200x/65/6a/e8/656ae808e49bd110d54b1ee63bd865f5.jpg" },
    { product_id: "p8", name: "Cão e dono", description: "Escultura minimalista em madeira, humano e cão encaixáveis.", price: 50.00, category:"Decoração", stock_quantity: 10, image_url: "https://i.pinimg.com/736x/74/db/05/74db054c7ca69225f0b4b68c9bf501e0.jpg" },
    { product_id: "p9", name: "Aparador de livros", description: "Suporte de livros em MDF do Harry Potter criativo e decorativo.", price: 50.00, category:"Decoração", stock_quantity: 10, image_url: "https://i.pinimg.com/736x/f1/b4/71/f1b4717beabb77db2a6da61055886b1e.jpg" },
    { product_id: "p10", name: "Quadro de indicação", description: "Placas de indicação em MDF, com ícones e frases ou palavras.", price: 100.00, category:"Sinalização", stock_quantity: 10, image_url: "https://i.pinimg.com/1200x/44/c7/72/44c77279ac807c247a68e643654ecffe.jpg" },
    { product_id: "p11", name: "Quadro de indicação externa", description: "Placas de indicação externa em MDF, decorada dedicada a ambiente externo.", price: 250.00, category:"Sinalização", stock_quantity: 10, image_url: "https://i.pinimg.com/736x/cc/17/2e/cc172e51072db36ece67186bf6535cd8.jpg" },
    { product_id: "p12", name: "Cabideiro de parede", description: "Cabideiro de parede em madeira rústico, funcional e decorativo.", price: 125.00, category:"Utilitários", stock_quantity: 10, image_url: "https://i.pinimg.com/originals/ba/c8/3b/bac83b69de5fbd6fc6e36d92ced8caf7.jpg" },
    { product_id: "p13", name: "Apoio de celular", description: "Suporte de celular em madeira elegante, funcional e minimalista.", price: 50.00, category:"Utilitários", stock_quantity: 10, image_url: "https://i.pinimg.com/1200x/c2/48/3d/c2483dd3a901157fee4ec0c31ba8538c.jpg" },
];

const MOCK_SERVICES: Service[] = [
    { service_id: "s1", name: "Montagem", description: "Montagem para seu item", price: 120.00 },
    { service_id: "s2", name: "Restauração", description: "Restauração de item antigo", price: 180.00 },
    { service_id: "s3", name: "Conserto", description: "Conserto para seu item danficado", price: 150.00 },
    { service_id: "s4", name: "Instalação", description: "Instalação de seu item", price: 100.00 },
    { service_id: "s5", name: "Verniz e acabamento", description: "Envernização e acabamento em seu item", price: 90.00 },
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