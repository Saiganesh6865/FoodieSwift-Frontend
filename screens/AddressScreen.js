import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { Button, Icon } from 'react-native-elements';
import { useCart } from '../context/CartContext';

export default function AddressScreen({ navigation, route }) {
    const { cartTotal, cartItems } = useCart();
    const [addressType, setAddressType] = useState('Home'); // Home or Work
    const [fullAddress, setFullAddress] = useState('123, Green Street, Tech Park, Bangalore');

    const displayTotal = route.params?.total || cartTotal;

    const handleProceed = () => {
        navigation.navigate('Payment', {
            amount: displayTotal,
            address: fullAddress,
            items: JSON.stringify(cartItems)
        });
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.header}>Delivery Address</Text>

            <View style={styles.card}>
                <View style={styles.row}>
                    <Icon name="location-on" type="material" color="#6200EE" />
                    <Text style={styles.cardTitle}>Saved Addresses</Text>
                </View>

                <TouchableOpacity
                    style={[styles.addrOption, addressType === 'Home' && styles.selected]}
                    onPress={() => { setAddressType('Home'); setFullAddress('123, Green Street, Tech Park, Bangalore'); }}
                >
                    <View style={styles.radio}>
                        {addressType === 'Home' && <View style={styles.radioInner} />}
                    </View>
                    <View>
                        <Text style={styles.addrTitle}>Home</Text>
                        <Text style={styles.addrText}>123, Green Street, Tech Park, Bangalore</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.addrOption, addressType === 'Work' && styles.selected]}
                    onPress={() => { setAddressType('Work'); setFullAddress('Office 404, Innovation Hub, Pune'); }}
                >
                    <View style={styles.radio}>
                        {addressType === 'Work' && <View style={styles.radioInner} />}
                    </View>
                    <View>
                        <Text style={styles.addrTitle}>Work</Text>
                        <Text style={styles.addrText}>Office 404, Innovation Hub, Pune</Text>
                    </View>
                </TouchableOpacity>
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>Add New Address</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter full address"
                    multiline
                    value={fullAddress}
                    onChangeText={setFullAddress}
                />
            </View>

            <View style={styles.footer}>
                <View>
                    <Text style={styles.totalLabel}>To Pay</Text>
                    <Text style={styles.totalAmount}>₹{displayTotal}</Text>
                </View>
                <Button
                    title="Proceed to Pay"
                    buttonStyle={styles.payBtn}
                    onPress={handleProceed}
                />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: '#f9f9f9', padding: 20 },
    header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
    card: { backgroundColor: 'white', padding: 15, borderRadius: 12, marginBottom: 20, elevation: 2 },
    row: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
    cardTitle: { fontSize: 16, fontWeight: 'bold', marginLeft: 10 },

    addrOption: { flexDirection: 'row', padding: 12, borderWidth: 1, borderColor: '#eee', borderRadius: 8, marginBottom: 10, alignItems: 'center' },
    selected: { borderColor: '#6200EE', backgroundColor: '#f3e5f5' },

    radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: '#6200EE', marginRight: 15, justifyContent: 'center', alignItems: 'center' },
    radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#6200EE' },

    addrTitle: { fontWeight: 'bold', marginBottom: 3 },
    addrText: { color: '#666', fontSize: 12, flexShrink: 1 },

    input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, marginTop: 10, height: 80, textAlignVertical: 'top' },

    footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: 20 },
    totalLabel: { color: '#888' },
    totalAmount: { fontSize: 22, fontWeight: 'bold', color: '#333' },
    payBtn: { backgroundColor: '#00C853', paddingHorizontal: 30, borderRadius: 10 }
});
