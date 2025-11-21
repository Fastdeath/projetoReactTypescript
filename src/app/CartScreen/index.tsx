import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, FlatList, Alert } from 'react-native';
import { Trash2, Package, Plus, Minus } from 'lucide-react-native';
import { Product, Service } from '@/services/ProductService';

interface CartItem {
  item: Product | Service;
  quantity: number;
}

interface CartScreenProps {
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onCheckout: () => void;
  onContinueShopping: () => void;
}

export function CartScreen({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  onContinueShopping,
}: CartScreenProps) {
  const getItemId = (item: Product | Service): string => {
    return 'product_id' in item ? (item as Product).product_id || '' : (item as Service).service_id || '';
  };

  const getTotalPrice = (): number => {
    return cartItems.reduce((total, item) => total + item.item.price * item.quantity, 0);
  };

  const handleIncrement = (itemId: string) => {
    const cartItem = cartItems.find(ci => getItemId(ci.item) === itemId);
    if (cartItem) {
      onUpdateQuantity(itemId, cartItem.quantity + 1);
    }
  };

  const handleDecrement = (itemId: string) => {
    const cartItem = cartItems.find(ci => getItemId(ci.item) === itemId);
    if (cartItem && cartItem.quantity > 1) {
      onUpdateQuantity(itemId, cartItem.quantity - 1);
    }
  };

  const renderCartItem = ({ item: cartItem }: { item: CartItem }) => {
    const itemId = getItemId(cartItem.item);
    const itemTotal = cartItem.item.price * cartItem.quantity;

    return (
      <View style={styles.cartItemContainer}>
        {cartItem.item.image_url ? (
          <Image
            source={{ uri: cartItem.item.image_url }}
            style={styles.itemImage}
          />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Package size={30} color="#2c46b1" />
          </View>
        )}

        <View style={styles.itemInfo}>
          <Text style={styles.itemName} numberOfLines={2}>
            {cartItem.item.name}
          </Text>
          <Text style={styles.itemPrice}>
            R$ {cartItem.item.price.toFixed(2).replace('.', ',')}
          </Text>

          <View style={styles.quantityControl}>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() => handleDecrement(itemId)}
            >
              <Minus size={16} color="#2c46b1" />
            </TouchableOpacity>

            <Text style={styles.quantityValue}>{cartItem.quantity}</Text>

            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() => handleIncrement(itemId)}
            >
              <Plus size={16} color="#2c46b1" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.itemRightSection}>
          <Text style={styles.itemTotal}>
            R$ {itemTotal.toFixed(2).replace('.', ',')}
          </Text>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => {
              Alert.alert(
                'Remover Item',
                `Deseja remover ${cartItem.item.name} do carrinho?`,
                [
                  { text: 'Cancelar', style: 'cancel' },
                  {
                    text: 'Remover',
                    style: 'destructive',
                    onPress: () => onRemoveItem(itemId),
                  },
                ]
              );
            }}
          >
            <Trash2 size={20} color="#f44336" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🛒 Meu Carrinho</Text>
        <Text style={styles.itemCount}>
          {cartItems.length} {cartItems.length === 1 ? 'item' : 'itens'}
        </Text>
      </View>

      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Package size={60} color="#ddd" />
          <Text style={styles.emptyText}>Seu carrinho está vazio</Text>
          <Text style={styles.emptySubtext}>
            Adicione itens para começar suas compras
          </Text>
          <TouchableOpacity
            style={styles.continuShoppingButton}
            onPress={onContinueShopping}
          >
            <Text style={styles.continuShoppingButtonText}>← Continuar Comprando</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={(item) => getItemId(item.item)}
            renderItem={renderCartItem}
            scrollEnabled
            contentContainerStyle={styles.listContent}
          />

          <View style={styles.bottomSection}>
            <View style={styles.totalSection}>
              <Text style={styles.totalLabel}>Total da Compra:</Text>
              <Text style={styles.totalPrice}>
                R$ {getTotalPrice().toFixed(2).replace('.', ',')}
              </Text>
            </View>

            <View style={styles.buttonsContainer}>
              <TouchableOpacity
                style={styles.backButton}
                onPress={onContinueShopping}
              >
                <Text style={styles.backButtonText}>← Continuar Comprando</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.checkoutButton}
                onPress={onCheckout}
              >
                <Text style={styles.checkoutButtonText}>Confirmar Compra →</Text>
              </TouchableOpacity>
            </View>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#2c46b1',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  itemCount: {
    fontSize: 12,
    color: '#e0e0e0',
  },
  listContent: {
    padding: 12,
  },
  cartItemContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2c46b1',
  },
  itemImage: {
    width: 70,
    height: 70,
    borderRadius: 6,
    backgroundColor: '#f0f0f0',
  },
  imagePlaceholder: {
    width: 70,
    height: 70,
    borderRadius: 6,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  itemName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 13,
    color: '#2c46b1',
    fontWeight: '600',
    marginBottom: 6,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 6,
    padding: 4,
    width: 100,
  },
  quantityButton: {
    flex: 1,
    paddingVertical: 4,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityValue: {
    flex: 1,
    textAlign: 'center',
    fontSize: 13,
    fontWeight: 'bold',
    color: '#333',
  },
  itemRightSection: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginLeft: 8,
  },
  itemTotal: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c46b1',
  },
  deleteButton: {
    padding: 6,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#999',
    marginTop: 16,
    marginBottom: 4,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginBottom: 24,
    textAlign: 'center',
  },
  continuShoppingButton: {
    backgroundColor: '#2c46b1',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 6,
  },
  continuShoppingButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  bottomSection: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 20,
  },
  totalSection: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 6,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#2c46b1',
  },
  totalLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  totalPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c46b1',
  },
  buttonsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  backButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#2c46b1',
    alignItems: 'center',
  },
  backButtonText: {
    color: '#2c46b1',
    fontSize: 14,
    fontWeight: 'bold',
  },
  checkoutButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 6,
    backgroundColor: '#2c46b1',
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});