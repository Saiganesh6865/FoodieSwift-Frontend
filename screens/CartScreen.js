import React from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Button, Icon } from 'react-native-elements';
import { useCart } from '../context/CartContext';

export default function CartScreen({ navigation, route }) {
    const { merchant } = route.params || {}; // Assuming merchant param passed down or global
    const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

    const handleCheckout = () => {
        if (cartCount === 0) return;
        navigation.navigate('Address', { total: cartTotal });
    };

    const renderItem = ({ item }) => (
        <View style={styles.item}>
            <Image source={{ uri: item.image_url }} style={styles.img} />
            <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>₹{item.price * item.quantity}</Text>
                <View style={styles.controls}>
                    <TouchableOpacity onPress={() => updateQuantity(item.id, -1)}>
                        <Icon name="remove-circle-outline" type="material" />
                    </TouchableOpacity>
                    <Text style={styles.qty}>{item.quantity}</Text>
                    <TouchableOpacity onPress={() => updateQuantity(item.id, 1)}>
                        <Icon name="add-circle-outline" type="material" />
                    </TouchableOpacity>
                </View>
            </View>
            <TouchableOpacity onPress={() => removeFromCart(item.id)} style={styles.delete}>
                <Icon name="delete" type="material" color="red" />
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Your Cart</Text>
            {cartItems.length === 0 ? (
                <View style={styles.empty}>
                    <Icon name="shopping-cart" type="material" size={64} color="#ccc" />
                    <Text style={styles.emptyText}>Cart is empty</Text>
                </View>
            ) : (
                <FlatList
                    data={cartItems}
                    keyExtractor={item => item.id.toString()}
                    renderItem={renderItem}
                />
            )}

            <View style={styles.footer}>
                <View style={styles.totalRow}>
                    <Text style={styles.totalLabel}>Total:</Text>
                    <Text style={styles.totalValue}>₹{cartTotal}</Text>
                </View>
                <Button
                    title="Checkout"
                    buttonStyle={styles.checkoutBtn}
                    onPress={handleCheckout}
                    disabled={cartItems.length === 0}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8f8f8', padding: 20 },
    header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
    item: { flexDirection: 'row', backgroundColor: 'white', borderRadius: 10, padding: 10, marginBottom: 10, alignItems: 'center' },
    img: { width: 60, height: 60, borderRadius: 10 },
    info: { flex: 1, marginLeft: 15 },
    name: { fontWeight: 'bold', fontSize: 16 },
    price: { color: '#00C853', fontWeight: 'bold' },
    controls: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
    qty: { marginHorizontal: 10, fontWeight: 'bold' },
    delete: { padding: 10 },
    empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    emptyText: { color: '#aaa', marginTop: 10, fontSize: 18 },
    footer: { borderTopWidth: 1, borderTopColor: '#eee', paddingTop: 20 },
    totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
    totalLabel: { fontSize: 18 },
    totalValue: { fontSize: 24, fontWeight: 'bold', color: '#00C853' },
    checkoutBtn: { backgroundColor: '#6200EE', borderRadius: 10, paddingVertical: 15 }
});
