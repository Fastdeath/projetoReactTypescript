import { FilterStatus } from '@/Types/FilterStatus';
import { supabase } from '@/lib/supabase';

export interface Product {
    product_id?: string;
    name: string;
    description?: string;
    price: number;
    category: string;
    stock_quantity: number; 
    image_url?: string;
    created_at?: string;
    last_modified?: string;
}

export interface Service {
    service_id?: string;
    name: string;
    description?: string;
    price: number;
    category?: string;
    image_url?: string;
    created_at?: string;
    last_modified?: string;
}

// Dados de Exemplo 
const MOCK_PRODUCTS: Product[] = [
  
    { name: "Mesa de canto / lateral em madeira", description: "Ideal para sua sala.", price: 539.90, category:"moveis", stock_quantity: 10, image_url: "cadeira.png"},
    { name: "Cadeira", description: "Design moderno e elegante.", price: 149.99, category:"moveis", stock_quantity: 10 }, 
    { name: "Escrivaninha", description: "Funcional e elegante, esta escrivaninha foi desenvolvida para quem busca praticidade sem abrir mão do design.", price: 400.00, category:"moveis", stock_quantity: 10},
    { name: "Cadeira de paletes", description: "Cadeira com design simples com aparência rústica.", price: 100.00, category:"moveis", stock_quantity: 10, image_url: "https://i.pinimg.com/1200x/33/58/1d/33581d9e1fd2ecfe4ecefea829b9d93a.jpg" },
    { name: "Mesa de paletes", description: "Mesa com design simples com aparência rústica.", price: 150.00, category:"moveis", stock_quantity: 10, image_url: "https://i.pinimg.com/736x/e1/3a/4b/e13a4ba1e3f274b2656a991dfc070af6.jpg" },
    { name: "Elefante de madeira", description: "Balanço infantil, divertido e com design encantador.", price: 450.00, category:"Brinquedos", stock_quantity: 10, image_url: "https://i.pinimg.com/736x/93/ad/15/93ad1545f8006c57e5d1a153a2b9a7c0.jpg" },
    { name: "Carrinho de rolimã", description: "Carrinho de rolimã de madeira robusto, divertido e pronto para uso.", price: 450.00, category:"Brinquedos", stock_quantity: 10, image_url: "https://i.pinimg.com/1200x/65/6a/e8/656ae808e49bd110d54b1ee63bd865f5.jpg" },
    { name: "Cão e dono", description: "Escultura minimalista em madeira, humano e cão encaixáveis.", price: 50.00, category:"Decoração", stock_quantity: 10, image_url: "https://i.pinimg.com/736x/74/db/05/74db054c7ca69225f0b4b68c9bf501e0.jpg" },
    { name: "Aparador de livros", description: "Suporte de livros em MDF do Harry Potter criativo e decorativo.", price: 50.00, category:"Decoração", stock_quantity: 10, image_url: "https://i.pinimg.com/736x/f1/b4/71/f1b4717beabb77db2a6da61055886b1e.jpg" },
    { name: "Quadro de indicação", description: "Placas de indicação em MDF, com ícones e frases ou palavras.", price: 100.00, category:"Sinalização", stock_quantity: 10, image_url: "https://i.pinimg.com/1200x/44/c7/72/44c77279ac807c247a68e643654ecffe.jpg" },
    { name: "Quadro de indicação externa", description: "Placas de indicação externa em MDF, decorada dedicada a ambiente externo.", price: 250.00, category:"Sinalização", stock_quantity: 10, image_url: "https://i.pinimg.com/736x/cc/17/2e/cc172e51072db36ece67186bf6535cd8.jpg" },
    { name: "Cabideiro de parede", description: "Cabideiro de parede em madeira rústico, funcional e decorativo.", price: 125.00, category:"Utilitários", stock_quantity: 10, image_url: "https://i.pinimg.com/originals/ba/c8/3b/bac83b69de5fbd6fc6e36d92ced8caf7.jpg" },
    { name: "Apoio de celular", description: "Suporte de celular em madeira elegante, funcional e minimalista.", price: 50.00, category:"Utilitários", stock_quantity: 10, image_url: "https://i.pinimg.com/1200x/c2/48/3d/c2483dd3a901157fee4ec0c31ba8538c.jpg" },
];

const MOCK_SERVICES: Service[] = [
    { name: "Montagem", description: "Montagem de seu item", price: 120.00, category: "Serviços" },
    { name: "Restauração", description: "Restauração de item antigo", price: 170.00, category: "Serviços" },
    { name: "Conserto", description: "Conserto para seu item danficado", price: 140.00, category: "Serviços" },
    { name: "Instalação", description: "Instalação de seu item", price: 110.00, category: "Serviços" },
    { name: "Verniz e acabamento", description: "Envernização e acabamento em seu item", price: 80.00, category: "Serviços" },
];

export const itemService = {
    // ========== PRODUTOS ==========
    
    // Busca todos os produtos do Supabase
    async getAllProducts(): Promise<Product[]> {
        try {
            const { data, error } = await supabase
                .from('products')
                .select('*');
            
            if (error) {
                console.warn('Erro ao buscar produtos do Supabase, usando dados mockados:', error);
                return MOCK_PRODUCTS;
            }
            
            return data || MOCK_PRODUCTS;
        } catch (error) {
            console.warn('Erro na conexão com Supabase, usando dados mockados:', error);
            return MOCK_PRODUCTS;
        }
    },

    // Busca produtos por categoria
    async getProductsByCategory(category: string): Promise<Product[]> {
        try {
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .eq('category', category);
            
            if (error) {
                console.warn(`Erro ao buscar produtos por categoria: ${category}`, error);
                return MOCK_PRODUCTS.filter(p => p.category === category);
            }
            
            return data || [];
        } catch (error) {
            console.warn('Erro na conexão com Supabase:', error);
            return MOCK_PRODUCTS.filter(p => p.category === category);
        }
    },

    // Insere um novo produto
    async createProduct(product: Product): Promise<Product | null> {
        try {
            const { data, error } = await supabase
                .from('products')
                .insert([product])
                .select();
            
            if (error) {
                console.error('Erro ao criar produto:', error);
                return null;
            }
            
            return data?.[0] || null;
        } catch (error) {
            console.error('Erro na conexão com Supabase:', error);
            return null;
        }
    },

    // Insere múltiplos produtos
    async createMultipleProducts(products: Product[]): Promise<Product[]> {
        try {
            const { data, error } = await supabase
                .from('products')
                .insert(products)
                .select();
            
            if (error) {
                console.error('Erro ao criar múltiplos produtos:', error);
                return [];
            }
            
            return data || [];
        } catch (error) {
            console.error('Erro na conexão com Supabase:', error);
            return [];
        }
    },

    // Atualiza um produto
    async updateProduct(product_id: string, updates: Partial<Product>): Promise<Product | null> {
        try {
            const { data, error } = await supabase
                .from('products')
                .update(updates)
                .eq('product_id', product_id)
                .select();
            
            if (error) {
                console.error('Erro ao atualizar produto:', error);
                return null;
            }
            
            return data?.[0] || null;
        } catch (error) {
            console.error('Erro na conexão com Supabase:', error);
            return null;
        }
    },

    // ========== SERVIÇOS ==========

    // Busca todos os serviços do Supabase
    async getAllServices(): Promise<Service[]> {
        try {
            const { data, error } = await supabase
                .from('services')
                .select('*');
            
            if (error) {
                console.warn('Erro ao buscar serviços do Supabase, usando dados mockados:', error);
                return MOCK_SERVICES;
            }
            
            return data || MOCK_SERVICES;
        } catch (error) {
            console.warn('Erro na conexão com Supabase, usando dados mockados:', error);
            return MOCK_SERVICES;
        }
    },

    // Busca serviços por categoria
    async getServicesByCategory(category: string): Promise<Service[]> {
        try {
            const { data, error } = await supabase
                .from('services')
                .select('*')
                .eq('category', category);
            
            if (error) {
                console.warn(`Erro ao buscar serviços por categoria: ${category}`, error);
                return MOCK_SERVICES.filter(s => s.category === category);
            }
            
            return data || [];
        } catch (error) {
            console.warn('Erro na conexão com Supabase:', error);
            return MOCK_SERVICES.filter(s => s.category === category);
        }
    },

    // Insere um novo serviço
    async createService(service: Service): Promise<Service | null> {
        try {
            const { data, error } = await supabase
                .from('services')
                .insert([service])
                .select();
            
            if (error) {
                console.error('Erro ao criar serviço:', error);
                return null;
            }
            
            return data?.[0] || null;
        } catch (error) {
            console.error('Erro na conexão com Supabase:', error);
            return null;
        }
    },

    // Insere múltiplos serviços
    async createMultipleServices(services: Service[]): Promise<Service[]> {
        try {
            const { data, error } = await supabase
                .from('services')
                .insert(services)
                .select();
            
            if (error) {
                console.error('Erro ao criar múltiplos serviços:', error);
                return [];
            }
            
            return data || [];
        } catch (error) {
            console.error('Erro na conexão com Supabase:', error);
            return [];
        }
    },

    // Atualiza um serviço
    async updateService(service_id: string, updates: Partial<Service>): Promise<Service | null> {
        try {
            const { data, error } = await supabase
                .from('services')
                .update(updates)
                .eq('service_id', service_id)
                .select();
            
            if (error) {
                console.error('Erro ao atualizar serviço:', error);
                return null;
            }
            
            return data?.[0] || null;
        } catch (error) {
            console.error('Erro na conexão com Supabase:', error);
            return null;
        }
    },

    // Função helper para popular o banco com dados mockados
    async populateWithMockData(): Promise<{ products: number; services: number }> {
        try {
            const productsResult = await this.createMultipleProducts(MOCK_PRODUCTS);
            const servicesResult = await this.createMultipleServices(MOCK_SERVICES);
            
            return {
                products: productsResult.length,
                services: servicesResult.length
            };
        } catch (error) {
            console.error('Erro ao popular banco com dados mockados:', error);
            return { products: 0, services: 0 };
        }
    }
};