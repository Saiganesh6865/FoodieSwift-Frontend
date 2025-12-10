import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Button, Icon } from 'react-native-elements';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
    const { addToCart, removeFromCart, updateQuantity, cartItems } = useCart();
    const cartItem = cartItems.find(item => item.id === product.id);
    const quantity = cartItem ? cartItem.quantity : 0;

    return (
        <View style={styles.card}>
            <Image source={{ uri: product.image_url }} style={styles.image} />
            <View style={styles.info}>
                <Text style={styles.name}>{product.name}</Text>
                <Text style={styles.desc} numberOfLines={2}>{product.description}</Text>
                <View style={styles.row}>
                    <Text style={styles.price}>₹{product.price}</Text>
                    <View style={styles.rating}>
                        <Icon name="star" type="material" size={14} color="#FFD700" />
                        <Text style={styles.ratingText}>{product.rating}</Text>
                    </View>
                </View>

                {quantity === 0 ? (
                    <TouchableOpacity style={styles.addBtn} onPress={() => addToCart(product)}>
                        <Text style={styles.addBtnText}>ADD</Text>
                    </TouchableOpacity>
                ) : (
                    <View style={styles.stepper}>
                        <TouchableOpacity onPress={() => updateQuantity(product.id, -1)} style={styles.stepBtn}>
                            <Text style={styles.stepText}>-</Text>
                        </TouchableOpacity>
                        <Text style={styles.qtyText}>{quantity}</Text>
                        <TouchableOpacity onPress={() => updateQuantity(product.id, 1)} style={styles.stepBtn}>
                            <Text style={styles.stepText}>+</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: { width: '48%', backgroundColor: 'white', borderRadius: 12, marginBottom: 15, elevation: 4, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5 },
    image: { width: '100%', height: 130, borderTopLeftRadius: 12, borderTopRightRadius: 12 },
    info: { padding: 12 },
    name: { fontSize: 15, fontWeight: 'bold', marginBottom: 4, color: '#333' },
    desc: { fontSize: 11, color: '#888', marginBottom: 8, height: 30 },
    row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
    price: { fontSize: 16, fontWeight: 'bold', color: '#2e7d32' },
    rating: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF9C4', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
    ratingText: { fontSize: 11, fontWeight: 'bold', marginLeft: 2, color: '#Fbc02d' },
    addBtn: { backgroundColor: 'white', borderColor: '#d32f2f', borderWidth: 1, borderRadius: 8, paddingVertical: 8, alignItems: 'center', elevation: 1 },
    addBtnText: { color: '#d32f2f', fontWeight: 'bold', fontSize: 14 },
    stepper: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#ffebee', borderRadius: 8, paddingVertical: 4, paddingHorizontal: 4 },
    stepBtn: { width: 30, alignItems: 'center', justifyContent: 'center' },
    stepText: { fontSize: 18, color: '#d32f2f', fontWeight: 'bold' },
    qtyText: { fontSize: 16, fontWeight: 'bold', color: '#d32f2f' }
});
