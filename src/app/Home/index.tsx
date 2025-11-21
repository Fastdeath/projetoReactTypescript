
import React, { useState, useEffect, useCallback, useRef } from "react"
import { View , Image, TouchableOpacity, Text, FlatList, Alert, Modal, Animated} from "react-native"

import { Item } from "@/componentes/Item" 
import { Input } from "@/componentes/Input"
import { Filter } from "@/componentes/Filter"
import { Button } from "@/componentes/Button"
import { Login } from "../Login"
import { ItemDetail } from "../ItemDetail"
import { CartScreen } from "../CartScreen"

import styles from "./styles"
import { itemService, Product, Service } from "../../services/ProductService"
import { FilterStatus } from "../../Types/FilterStatus"


const FILTER_STATUS: FilterStatus[] = [FilterStatus.PRODUTO, FilterStatus.SERVICO]
function getItemStatus(item: Product | Service): FilterStatus {
  if ('stock_quantity' in item) {
    return FilterStatus.PRODUTO;
  }

  return FilterStatus.SERVICO;
}


interface CartItem {
  item: Product | Service;
  quantity: number;
}

export function Home() {
  const [filter, setFilter] = useState<FilterStatus>(FilterStatus.PRODUTO)
  const [searchQuery, setSearchQuery] = useState("")
  const [items, setItems] = useState<(Product | Service)[]>([])
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userEmail, setUserEmail] = useState("")
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [selectedItem, setSelectedItem] = useState<(Product | Service) | null>(null)
  const [showCartScreen, setShowCartScreen] = useState(false)
  
  const slideAnim = useRef(new Animated.Value(0)).current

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
          (item.description?.toLowerCase().includes(query) ?? false)
        );
      }

     
      if (filter === FilterStatus.PRODUTO) {
        allItems = allItems.filter(item => getItemStatus(item) === FilterStatus.PRODUTO);
      } else if (filter === FilterStatus.SERVICO) {
        allItems = allItems.filter(item => getItemStatus(item) === FilterStatus.SERVICO);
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
    return 'product_id' in item ? ((item as Product).product_id || '') : ((item as Service).service_id || '');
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

  function handleUpdateCartQuantity(id: string, quantity: number) {
    if (quantity < 1) {
      handleRemoveFromCart(id);
      return;
    }
    setCartItems(prev => prev.map(item =>
      getItemId(item.item) === id ? { ...item, quantity } : item
    ));
  }

  function getTotalCartItems(): number {
    return cartItems.reduce((total, cartItem) => total + cartItem.quantity, 0);
  }

  async function handleClearCart(){
    setCartItems([]);
    Alert.alert("Carrinho limpo", "Todos os itens foram removidos do carrinho.");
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
            setShowCartScreen(true);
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
              onPress={() => {
                const isMovingRight = status === FilterStatus.SERVICO;
                Animated.timing(slideAnim, {
                  toValue: isMovingRight ? 1 : 0,
                  duration: 300,
                  useNativeDriver: true,
                }).start();
                setFilter(status);
              }}
            />
          ))}    
        </View>

        {loading ? (
          <Text style={styles.empty}>Carregando itens...</Text>
        ) : (
          <Animated.View style={{
            flex: 1,
            width: '100%',
            transform: [{
              translateX: slideAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 0],
              })
            }],
            opacity: slideAnim.interpolate({
              inputRange: [0, 0.5, 1],
              outputRange: [1, 0.7, 1],
            })
          }}>
          <FlatList
            data={items}
            keyExtractor={(item) => (
              'product_id' in item ? ((item as Product).product_id || '') : ((item as Service).service_id || '')
            )}
            renderItem={({item}) => {
              const itemId = 'product_id' in item 
                ? (item as Product).product_id || '' 
                : (item as Service).service_id || '';
              console.log(`Produto: ${item.name} | Estoque: ${'stock_quantity' in item ? item.stock_quantity : 'N/A'}`);

              return (
                <Item           
                  data={{
                    id: itemId,
                    name: item.name,
                    price: item.price,
                    image_url: item.image_url,
                  }}
                  onPress={() => setSelectedItem(item)}
                />
              );
              
            }}
            
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={() => <Text style={styles.empty}>Nenhum item encontrado.</Text>}
          />
          </Animated.View>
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
          setShowCartScreen(true);
        }} />
      </View>
    </Modal>

    <Modal
      visible={selectedItem !== null}
      transparent={false}
      animationType="slide"
      onRequestClose={() => setSelectedItem(null)}
    >
      {selectedItem && (
        <ItemDetail 
          item={selectedItem}
          onAddToCart={(item, quantity) => {
            const itemId = 'product_id' in item 
              ? (item as Product).product_id || '' 
              : (item as Service).service_id || '';
            const existingCartItem = cartItems.find(ci => {
              const ciId = 'product_id' in ci.item 
                ? (ci.item as Product).product_id || '' 
                : (ci.item as Service).service_id || '';
              return ciId === itemId;
            });

            if (existingCartItem) {
              setCartItems(prev => prev.map(ci => {
                const ciId = 'product_id' in ci.item 
                  ? (ci.item as Product).product_id || '' 
                  : (ci.item as Service).service_id || '';
                return ciId === itemId 
                  ? { ...ci, quantity: ci.quantity + quantity }
                  : ci;
              }));
            } else {
              setCartItems(prev => [...prev, { item, quantity }]);
            }
            
            Alert.alert("Sucesso", `${quantity} item(ns) adicionado(s) ao carrinho!`);
            setSelectedItem(null);
          }}
          onBack={() => setSelectedItem(null)}
        />
      )}
    </Modal>

    <Modal
      visible={showCartScreen}
      transparent={false}
      animationType="slide"
      onRequestClose={() => setShowCartScreen(false)}
    >
      <CartScreen
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveFromCart}
        onCheckout={() => {
          const total = cartItems.reduce((acc, item) => acc + (item.item.price * item.quantity), 0);
          Alert.alert(
            "Pedido Finalizado",
            `Total de itens: ${getTotalCartItems()}\n\n${cartItems.map(cartItem => `- ${cartItem.item.name} (x${cartItem.quantity}) - R$ ${(cartItem.item.price * cartItem.quantity).toFixed(2)}`).join('\n')}\n\nTotal: R$ ${total.toFixed(2)}\n\nObrigado pela compra!`,
            [
              {
                text: "OK",
                onPress: () => {
                  setCartItems([]);
                  setShowCartScreen(false);
                },
              },
            ]
          );
        }}
        onContinueShopping={() => {
          setShowCartScreen(false);
        }}
      />
    </Modal>
    </>
  )
}
