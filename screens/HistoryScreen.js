import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import axios from 'axios';
import { API_URL } from '../config';
import moment from 'moment';

export default function HistoryScreen({ route }) {
    const { merchant } = route.params || {};
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchHistory = async () => {
        try {
            const res = await axios.get(`${API_URL}/transaction/history/${merchant.id}`);
            setTransactions(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHistory();
    }, []);

    const renderItem = ({ item }) => {
        let parsedItems = [];
        try {
            parsedItems = item.items ? JSON.parse(item.items) : [];
        } catch (e) { parsedItems = []; }

        return (
            <View style={styles.card}>
                <View style={styles.row}>
                    <Text style={styles.amount}>₹{item.amount}</Text>
                    <Text style={styles.date}>{moment(item.created_at).format('DD MMM, hh:mm A')}</Text>
                </View>

                {parsedItems.length > 0 && (
                    <View style={styles.itemsContainer}>
                        {parsedItems.map((prod, idx) => (
                            <Text key={idx} style={styles.itemText}>
                                {prod.quantity}x {prod.name}
                            </Text>
                        ))}
                    </View>
                )}

                {item.address && (
                    <Text style={styles.addressText} numberOfLines={1}>📍 {item.address}</Text>
                )}

                <View style={[styles.row, { marginTop: 8 }]}>
                    <Text style={styles.ref}>#{item.reference_id ? item.reference_id.slice(-8) : 'N/A'}</Text>
                    <View style={[styles.badge, item.status === 'success' ? styles.success : styles.failed]}>
                        <Text style={styles.badgeText}>{item.status.toUpperCase()}</Text>
                    </View>
                </View>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Recent Transactions</Text>
            {loading ? (
                <ActivityIndicator size="large" color="#6200EE" />
            ) : (
                <FlatList
                    data={transactions}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={renderItem}
                    contentContainerStyle={{ paddingBottom: 20 }}
                    refreshing={loading}
                    onRefresh={fetchHistory}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
    header: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, color: '#333' },
    card: { backgroundColor: 'white', padding: 15, borderRadius: 10, marginBottom: 10, elevation: 2 },
    row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 },
    amount: { fontSize: 18, fontWeight: 'bold', color: '#333' },
    date: { color: '#888', fontSize: 12 },
    ref: { color: '#aaa', fontSize: 12, fontFamily: 'monospace' },
    badge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 5 },
    success: { backgroundColor: '#e8f5e9' },
    failed: { backgroundColor: '#ffebee' },
    badgeText: { fontSize: 10, fontWeight: 'bold', color: '#333' },
    itemsContainer: { marginVertical: 8, paddingLeft: 5, borderLeftWidth: 2, borderLeftColor: '#eee' },
    itemText: { fontSize: 13, color: '#555' },
    addressText: { fontSize: 11, color: '#888', fontStyle: 'italic', marginBottom: 5 }
});
