import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Package } from 'lucide-react-native';

interface ItemData {
    id: string;
    name: string;
    price: number;
    image_url?: string;
}

interface ItemProps {
    data: ItemData;
    onPress: () => void;
}

export function Item({ data, onPress }: ItemProps) {
    return (
        <TouchableOpacity style={itemStyles.container} onPress={onPress}>
            {data.image_url ? (
                <Image 
                    source={{ uri: data.image_url }}
                    style={itemStyles.image}
                />
            ) : (
                <View style={itemStyles.imagePlaceholder}>
                    <Package size={40} color="#8B4513" />
                </View>
            )}
            <View style={itemStyles.info}>
                <Text style={itemStyles.name} numberOfLines={2}>{data.name}</Text>
                <Text style={itemStyles.price}>R$ {data.price.toFixed(2).replace('.', ',')}</Text>
            </View>
        </TouchableOpacity>
    );
}

const itemStyles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        marginVertical: 6,
        marginHorizontal: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#8B4513',
        backgroundColor: '#F5E6D3',
    },
    image: {
        width: 80,
        height: 80,
        borderRadius: 6,
        backgroundColor: '#ccc',
    },
    imagePlaceholder: {
        width: 80,
        height: 80,
        borderRadius: 6,
        backgroundColor: '#f0f0f0',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ddd',
    },
    info: {
        flex: 1,
        marginLeft: 12,
        justifyContent: 'center',
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    price: {
        fontSize: 14,
        color: '#8B4513',
        fontWeight: '600',
    }
});