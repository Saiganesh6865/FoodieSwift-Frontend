import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function MerchantDashboard({ route, navigation }) {
    const { merchant } = route.params;

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.businessName}>{merchant.business_name || 'My Business'}</Text>
                <Text style={styles.status}>Status: {merchant.status}</Text>
                <Text style={styles.id}>Merchant ID: {merchant.id}</Text>
            </View>

            <TouchableOpacity
                style={styles.actionButton}
                onPress={() => navigation.navigate('Payment', { merchant_id: merchant.id })}
            >
                <Text style={styles.buttonText}>Create New Payment</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#f0f2f5' },
    card: { backgroundColor: 'white', padding: 20, borderRadius: 15, marginBottom: 20, elevation: 3 },
    businessName: { fontSize: 24, fontWeight: 'bold', color: '#1a1a1a' },
    status: { fontSize: 16, color: '#4CAF50', marginTop: 5, fontWeight: '600' },
    id: { fontSize: 14, color: '#888', marginTop: 5 },
    actionButton: { backgroundColor: '#6200EE', padding: 18, borderRadius: 12, alignItems: 'center', marginTop: 10 },
    buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold' }
});
