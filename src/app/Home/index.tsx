
import { useState, useEffect, useCallback } from "react"
import { View , Image, TouchableOpacity, Text, FlatList, Alert, Modal} from "react-native"

import { Item } from "@/componentes/Item" 
import { Input } from "@/componentes/Input"
import { Filter } from "@/componentes/Filter"
import { Button } from "@/componentes/Button"
import { Login } from "../Login"

import styles from "./styles"
import { itemService, Product, Service } from "../../services/ProductService"
import { FilterStatus } from "../../Types/FilterStatus"
import React from "react"


const FILTER_STATUS: FilterStatus[] = [FilterStatus.AVAILABLE, FilterStatus.UNAVAILABLE]
function getItemStatus(item: Product | Service): FilterStatus {
  if ('stock_quantity' in item) {
    return item.stock_quantity > 0 ? FilterStatus.AVAILABLE : FilterStatus.UNAVAILABLE;
  }

  return FilterStatus.AVAILABLE;
}


interface CartItem {
  item: Product | Service;
  quantity: number;
}

export function Home() {
  const [filter, setFilter] = useState<FilterStatus>(FilterStatus.AVAILABLE)
  const [searchQuery, setSearchQuery] = useState("")
  const [items, setItems] = useState<(Product | Service)[]>([])
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userEmail, setUserEmail] = useState("")
  const [showLoginModal, setShowLoginModal] = useState(false)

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

  // Funções de manipulação
  function getItemId(item: Product | Service): string {
    return 'product_id' in item ? item.product_id : item.service_id;
  }

  async function handleAddToCart(item: Product | Service) {
    const itemId = getItemId(item);
    const existingCartItem = cartItems.find(cartItem => 
      getItemId(cartItem.item) === itemId
    );

    if (existingCartItem) {
      // Se já existe, aumenta a quantidade
      setCartItems(prev => prev.map(cartItem =>
        getItemId(cartItem.item) === itemId
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
      Alert.alert("Sucesso", `Quantidade aumentada para ${existingCartItem.quantity + 1}!`);
    } else {
      // Se não existe, adiciona com quantidade 1
      setCartItems(prev => [...prev, { item, quantity: 1 }]);
      Alert.alert("Sucesso", "Item adicionado ao carrinho!");
    }
  }

  async function handleRemoveFromCart(id: string) {
    setCartItems(prev => prev.filter(cartItem => 
      getItemId(cartItem.item) !== id
    ));
  }

  function getTotalCartItems(): number {
    return cartItems.reduce((total, cartItem) => total + cartItem.quantity, 0);
  }

  async function handleClearCart(){
    setCartItems([]);
    Alert.alert("Carrinho limpo", "Todos os itens foram removidos do carrinho.");
  }

  async function handleToggleItemStatus(id: string){
    const item = items.find(item => 
      ('product_id' in item && item.product_id === id) ||
      ('service_id' in item && item.service_id === id)
    );
    if (item) {
      handleAddToCart(item);
    }
  }

  return (
    <>
    <View style={{ ...styles.container }}>
      <Image source={require("@/assets/logo.png")}
       style={{ ...styles.logo }}/>
      <View style={styles.form}>        
        <Input 
          placeholder="Buscar produtos ou serviços..." 
          onChangeText={setSearchQuery}
          value={searchQuery}
        />

        {isLoggedIn && (
          <View style={styles.userInfo}>
            <Text style={styles.userEmail}>👤 {userEmail}</Text>
            <TouchableOpacity onPress={() => {
              setIsLoggedIn(false);
              setUserEmail("");
              setCartItems([]);
            }}>
              <Text style={styles.logoutButton}>Sair</Text>
            </TouchableOpacity>
          </View>
        )}

        <TouchableOpacity 
          style={styles.cartButton}
          onPress={() => {
            if (cartItems.length === 0) {
              Alert.alert("Carrinho vazio", "Adicione itens ao carrinho antes de finalizar.");
              return;
            }
            if (!isLoggedIn) {
              setShowLoginModal(true);
              return;
            }
            const total = cartItems.reduce((acc, item) => acc + (item.item.price * item.quantity), 0);
            Alert.alert("Finalizar Pedido", `Total de itens: ${getTotalCartItems()}\n${cartItems.map(cartItem => `- ${cartItem.item.name} (x${cartItem.quantity}) - R$ ${(cartItem.item.price * cartItem.quantity).toFixed(2)}`).join('\n')}\n\nTotal: R$ ${total.toFixed(2)}\n\nPedido finalizado com sucesso!`, [
              { text: "OK", onPress: () => {
                setCartItems([]);
              }}
            ])
          }}
        >
          <Text style={styles.cartButtonText}>🛒 Carrinho</Text>
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>{getTotalCartItems()}</Text>
          </View>
        </TouchableOpacity>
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

          <TouchableOpacity style={styles.clearButton} onPress={handleClearCart}>
            <Text style={styles.clearText}>Limpar Carrinho</Text>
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
                  onRemove={() => handleRemoveFromCart(itemId)}
                />
              );
              
            }}
            
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={() => <Text style={styles.empty}>Nenhum item encontrado.</Text>}
          />
          
        )}
      </View>      
            <View style={styles.footer}>
        <Text style={styles.footerText}>© 2025 - Todos os direitos reservados</Text>
      </View>
    </View>

    <Modal
      visible={showLoginModal}
      transparent={true}
      animationType="slide"
      onRequestClose={() => setShowLoginModal(false)}
    >
      <View style={styles.modalOverlay}>
        <Login onLoginSuccess={(email: string) => {
          setIsLoggedIn(true);
          setUserEmail(email);
          setShowLoginModal(false);
          const total = cartItems.reduce((acc, item) => acc + (item.item.price * item.quantity), 0);
          Alert.alert("Finalizar Pedido", `Total de itens: ${getTotalCartItems()}\n${cartItems.map(cartItem => `- ${cartItem.item.name} (x${cartItem.quantity}) - R$ ${(cartItem.item.price * cartItem.quantity).toFixed(2)}`).join('\n')}\n\nTotal: R$ ${total.toFixed(2)}\n\nPedido finalizado com sucesso!`, [
            { text: "OK", onPress: () => {
              setCartItems([]);
            }}
          ])
        }} />
      </View>
    </Modal>
    </>
  )
}
