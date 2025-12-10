import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, Vibration } from 'react-native';
import { Button, Icon } from 'react-native-elements';
import * as Speech from 'expo-speech';
import axios from 'axios';
import { API_URL } from '../config';

export default function SoundboxPOS({ navigation, route }) {
    const { merchant } = route.params || {}; // Merchant might come from context in Tabs
    // Note: In Tab navigation, we might need a Global Context or pass params differently. 
    // For now, assuming we handle merchant ID retrieval locally if missing or passed down.

    const [amount, setAmount] = useState('0');
    const [loading, setLoading] = useState(false);

    const handleAdd = (val) => {
        Vibration.vibrate(10); // Haptic feedback
        setAmount((prev) => {
            if (prev === '0') return val.toString();
            return (parseInt(prev) + val).toString();
        });
    };

    const handleClear = () => {
        Vibration.vibrate(10);
        setAmount('0');
    };

    const handlePayment = () => {
        if (amount === '0') return;
        // Navigate to existing Payment Screen logic, but better flow
        // Or call create-order directly here for "Soundbox" experience
        navigation.navigate('Payment', { merchant_id: merchant?.id, initialAmount: amount });
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.shopName}>{merchant?.business_name || "MiniPay Shop"}</Text>
                <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>🟢 Online</Text>
                </View>
            </View>

            <View style={styles.displayContainer}>
                <Text style={styles.currency}>₹</Text>
                <Text style={styles.amount}>{amount}</Text>
            </View>

            <View style={styles.quickGrid}>
                {[10, 20, 50, 100, 200, 500].map((val) => (
                    <TouchableOpacity key={val} style={styles.quickBtn} onPress={() => handleAdd(val)}>
                        <Text style={styles.quickBtnText}>+{val}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <View style={styles.keypad}>
                <Button
                    title="Clear"
                    type="outline"
                    buttonStyle={styles.clearBtn}
                    titleStyle={{ color: 'red' }}
                    onPress={handleClear}
                />
                <Button
                    title="Collect Payment"
                    buttonStyle={styles.payBtn}
                    containerStyle={{ flex: 1, marginLeft: 10 }}
                    onPress={handlePayment}
                    icon={<Icon name="qr-code" type="material" color="white" style={{ marginRight: 10 }} />}
                />
            </View>

            <View style={styles.soundboxPromo}>
                <Icon name="volume-up" type="material" color="#6200EE" />
                <Text style={styles.soundboxText}>Soundbox Active: Voice confirmation enabled</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8f9fa', padding: 20 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
    shopName: { fontSize: 20, fontWeight: 'bold', color: '#333' },
    statusBadge: { backgroundColor: '#e8f5e9', padding: 5, borderRadius: 12 },
    statusText: { color: '#2e7d32', fontWeight: 'bold', fontSize: 12 },
    displayContainer: { backgroundColor: 'white', padding: 30, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 20, elevation: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
    currency: { fontSize: 24, color: '#888' },
    amount: { fontSize: 64, fontWeight: 'bold', color: '#333' },
    quickGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 20 },
    quickBtn: { width: '30%', backgroundColor: 'white', padding: 15, borderRadius: 10, alignItems: 'center', marginBottom: 15, elevation: 2 },
    quickBtnText: { fontSize: 18, fontWeight: 'bold', color: '#6200EE' },
    keypad: { flexDirection: 'row', marginBottom: 20 },
    clearBtn: { borderColor: 'red', borderWidth: 1, paddingVertical: 15 },
    payBtn: { backgroundColor: '#00C853', paddingVertical: 15, borderRadius: 10 },
    soundboxPromo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', opacity: 0.6 },
    soundboxText: { marginLeft: 10, color: '#6200EE' }
});
