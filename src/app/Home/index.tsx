
import { useState, useEffect, useCallback } from "react"
import { View , Image, TouchableOpacity, Text, FlatList, Alert } from "react-native"


import { Item } from "@/componentes/Item" 
import { Input } from "@/componentes/Input"
import { Filter } from "@/componentes/Filter"
import { Button } from "@/componentes/Button"

import styles from "./styles"
import { itemService, Product, Service, FilterStatus } from "@/services/ProductService"
import React from "react"


const FILTER_STATUS: FilterStatus[] = [FilterStatus.AVAILABLE, FilterStatus.UNAVAILABLE]
function getItemStatus(item: Product | Service): FilterStatus {
  if ('stock_quantity' in item) {
    return item.stock_quantity > 0 ? FilterStatus.AVAILABLE : FilterStatus.UNAVAILABLE;
  }

  return FilterStatus.AVAILABLE;
}


export function Home() {
  const [filter, setFilter] = useState<FilterStatus>(FilterStatus.AVAILABLE)
  const [searchQuery, setSearchQuery] = useState("")
  const [items, setItems] = useState<(Product | Service)[]>([])
  const [loading, setLoading] = useState(true);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      let fetchedProducts: Product[] = [];
      let fetchedServices: Service[] = [];

      fetchedProducts = await itemService.getAllProducts();
      fetchedServices = await itemService.getAllServices();

      let allItems: (Product | Service)[] = [...fetchedProducts, ...fetchedServices];

      // 1. Filtragem por busca
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        allItems = allItems.filter(item => 
          item.name.toLowerCase().includes(query) || 
          item.description.toLowerCase().includes(query)
        );
      }

     
      if (filter === FilterStatus.AVAILABLE) {
        allItems = allItems.filter(item => getItemStatus(item) === FilterStatus.AVAILABLE);
      } else if (filter === FilterStatus.UNAVAILABLE) {
        allItems = allItems.filter(item => getItemStatus(item) === FilterStatus.UNAVAILABLE);
      }

      setItems(allItems);
    } catch (error) {
      console.error("Erro ao carregar itens:", error);
      Alert.alert("Erro", "Não foi possível carregar os itens. Verifique o seu itemService.");
    } finally {
      setLoading(false);
    }
  }, [filter, searchQuery]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  // Funções de manipulação (mantidas como no original, com alertas)
  async function handleAddItem(){
    Alert.alert("Funcionalidade Indisponível", "A adição de novos produtos/serviços deve ser feita via painel administrativo ou uma tela específica.");
  }

  async function handleRemoveItem(id: string){
    Alert.alert("Funcionalidade Indisponível", "A remoção de produtos/serviços deve ser feita via painel administrativo ou uma tela específica.");
  }

  async function handleClearAll(){
    setSearchQuery("");
    setFilter(FilterStatus.AVAILABLE);
  }

  async function handleToggleItemStatus(id: string){
    Alert.alert("Funcionalidade Indisponível", "A alteração de status de produtos/serviços (disponibilidade) deve ser feita via painel administrativo.");
  }

  return (
    <View style={{ ...styles.container }}>
      <Image source={require("@/assets/logo.png")}
       style={{ ...styles.logo }}/>
      <View style={styles.form}>        
       <Input 
        placeholder="Buscar produtos ou serviços..." 
        onChangeText={setSearchQuery}
        value={searchQuery}
        />

       <Button title="Buscar" onPress={fetchItems}/>
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          {FILTER_STATUS.map((status) => (
            <Filter 
              key={status} 
              status={status} 
              isActive={status === filter}
              onPress={() => setFilter(status)}
            />
          ))}

          <TouchableOpacity style={styles.clearButton} onPress={handleClearAll}>
            <Text style={styles.clearText}>Limpar Filtros</Text>
          </TouchableOpacity>      
        </View>

        {loading ? (
          <Text style={styles.empty}>Carregando itens...</Text>
        ) : (
          <FlatList
            data={items}
            keyExtractor={(item) => (
              'product_id' in item ? item.product_id : item.service_id
            )}
            renderItem={({item}) => {
              const itemId = 'product_id' in item ? item.product_id : item.service_id;
              const itemStatus = getItemStatus(item);
               console.log(`Produto: ${item.name} | Estoque: ${'stock_quantity' in item ? item.stock_quantity : 'N/A'} | Status Calculado: ${itemStatus}`);
              // Formatação do preço para exibição
              const priceText = item.price ? ` - R$ ${item.price.toFixed(2).replace('.', ',')}` : '';

              return (
                <Item           
                  data={{
                    id: itemId,
                    description: item.name + priceText,
                    status: itemStatus as FilterStatus,
                  }}
                  onStatus={() => handleToggleItemStatus(itemId)}
                  onRemove={() => handleRemoveItem(itemId)}
                />
              );
              
            }}
            
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={() => <Text style={styles.empty}>Nenhum item encontrado.</Text>}
          />
          
        )}
      </View>      
    </View>
  )
}