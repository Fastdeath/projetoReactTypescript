import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { FilterStatus } from '@/services/ProductService'; 

interface ItemData {
    id: string;
    description: string;
    status: FilterStatus;
}

interface ItemProps {
    data: ItemData;
    // Reintroduzindo as props originais
    onStatus: () => void; 
    onRemove: () => void; 
}

export function Item({ data, onStatus, onRemove }: ItemProps) {
    const isAvailable = data.status === FilterStatus.AVAILABLE;

    return (
        <View style={[itemStyles.container, isAvailable ? itemStyles.available : itemStyles.unavailable]}>
            <Text style={itemStyles.description}>{data.description}</Text>
            <View style={itemStyles.actions}>
                <TouchableOpacity style={itemStyles.statusButton} onPress={onStatus}>
                    <Text style={itemStyles.buttonText}>{isAvailable ? 'Disponível' : 'Indisponível'}</Text>
                </TouchableOpacity>
                
            </View>
        </View>
    );
}

const itemStyles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        marginVertical: 5,
        borderRadius: 8,
        borderWidth: 1,
    },
    available: {
        borderColor: '#4CAF50', 
        backgroundColor: '#E8F5E9',
    },
    unavailable: {
        borderColor: '#F44336',
        backgroundColor: '#FFEBEE',
    },
    description: {
        flex: 1,
        fontSize: 16,
        color: '#333',
    },
    actions: {
        flexDirection: 'row',
        marginLeft: 10,
    },
    statusButton: {
        padding: 8,
        borderRadius: 4,
        backgroundColor: '#2196F3', 
        marginRight: 5,
    },
    removeButton: {
        padding: 8,
        borderRadius: 4,
        backgroundColor: '#F44336', 
    },
    buttonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 12,
    }
});