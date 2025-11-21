import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView, Alert } from 'react-native';
import { Package } from 'lucide-react-native';
import { Product, Service } from '@/services/ProductService';

interface ItemDetailProps {
    item: Product | Service;
    onAddToCart: (item: Product | Service, quantity: number) => void;
    onBack: () => void;
}

export function ItemDetail({ item, onAddToCart, onBack }: ItemDetailProps) {
    const [quantity, setQuantity] = useState(1);

    const handleAddToCart = () => {
        if (quantity < 1) {
            Alert.alert('Erro', 'Quantidade deve ser no mínimo 1');
            return;
        }
        onAddToCart(item, quantity);
    };

    const incrementQuantity = () => {
        setQuantity(prev => prev + 1);
    };

    const decrementQuantity = () => {
        if (quantity > 1) {
            setQuantity(prev => prev - 1);
        }
    };

    const isProduct = 'stock_quantity' in item;
    const totalPrice = item.price * quantity;

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.backButton} onPress={onBack}>
                <Text style={styles.backButtonText}>← Voltar</Text>
            </TouchableOpacity>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {item.image_url ? (
                    <Image
                        source={{ uri: item.image_url }}
                        style={styles.image}
                    />
                ) : (
                    <View style={styles.imagePlaceholder}>
                        <Package size={80} color="#8B4513" />
                    </View>
                )}

                <View style={styles.content}>
                    <Text style={styles.name}>{item.name}</Text>

                    <Text style={styles.type}>
                        {isProduct ? '📦 Produto' : '🔧 Serviço'}
                    </Text>

                    {isProduct && 'stock_quantity' in item && (
                        <View style={styles.stockInfo}>
                            <Text style={styles.stock}>
                                Em estoque: <Text style={styles.stockNumber}>{item.stock_quantity}</Text> un.
                            </Text>
                        </View>
                    )}

                    <Text style={styles.description}>{item.description}</Text>

                    <View style={styles.priceSection}>
                        <Text style={styles.priceLabel}>Preço unitário:</Text>
                        <Text style={styles.price}>R$ {item.price.toFixed(2).replace('.', ',')}</Text>
                    </View>

                    <View style={styles.quantitySection}>
                        <Text style={styles.quantityLabel}>Quantidade:</Text>
                        <View style={styles.quantityControl}>
                            <TouchableOpacity
                                style={styles.quantityButton}
                                onPress={decrementQuantity}
                            >
                                <Text style={styles.quantityButtonText}>−</Text>
                            </TouchableOpacity>

                            <Text style={styles.quantityValue}>{quantity}</Text>

                            <TouchableOpacity
                                style={styles.quantityButton}
                                onPress={incrementQuantity}
                            >
                                <Text style={styles.quantityButtonText}>+</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.totalSection}>
                        <Text style={styles.totalLabel}>Total:</Text>
                        <Text style={styles.totalPrice}>R$ {totalPrice.toFixed(2).replace('.', ',')}</Text>
                    </View>

                    <TouchableOpacity
                        style={styles.addButton}
                        onPress={handleAddToCart}
                    >
                        <Text style={styles.addButtonText}>🛒 Adicionar ao Carrinho</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    backButton: {
        padding: 12,
        paddingTop: 8,
    },
    backButtonText: {
        fontSize: 16,
        color: '#8B4513',
        fontWeight: '600',
    },
    scrollContent: {
        paddingBottom: 20,
    },
    image: {
        width: '100%',
        height: 280,
        backgroundColor: '#f0f0f0',
    },
    imagePlaceholder: {
        width: '100%',
        height: 280,
        backgroundColor: '#f0f0f0',
        justifyContent: 'center',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
    },
    content: {
        padding: 16,
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    type: {
        fontSize: 14,
        color: '#666',
        marginBottom: 12,
    },
    stockInfo: {
        backgroundColor: '#E8F5E9',
        padding: 10,
        borderRadius: 6,
        marginBottom: 12,
    },
    stock: {
        fontSize: 14,
        color: '#2E7D32',
    },
    stockNumber: {
        fontWeight: 'bold',
        color: '#2E7D32',
    },
    description: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
        marginBottom: 16,
    },
    priceSection: {
        marginBottom: 16,
    },
    priceLabel: {
        fontSize: 12,
        color: '#999',
        marginBottom: 4,
    },
    price: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#8B4513',
    },
    quantitySection: {
        marginBottom: 16,
    },
    quantityLabel: {
        fontSize: 12,
        color: '#999',
        marginBottom: 8,
    },
    quantityControl: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        borderRadius: 6,
        padding: 4,
        width: 120,
    },
    quantityButton: {
        flex: 1,
        paddingVertical: 8,
        paddingHorizontal: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    quantityButtonText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#8B4513',
    },
    quantityValue: {
        flex: 1,
        textAlign: 'center',
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    totalSection: {
        backgroundColor: '#F5E6D3',
        padding: 12,
        borderRadius: 6,
        marginBottom: 20,
        borderLeftWidth: 4,
        borderLeftColor: '#8B4513',
    },
    totalLabel: {
        fontSize: 12,
        color: '#666',
        marginBottom: 4,
    },
    totalPrice: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#8B4513',
    },
    addButton: {
        backgroundColor: '#8B4513',
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderRadius: 6,
        alignItems: 'center',
        marginBottom: 20,
    },
    addButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});