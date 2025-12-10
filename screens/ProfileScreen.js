import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Alert } from 'react-native';
import { Icon } from 'react-native-elements';

export default function ProfileScreen({ route, navigation }) {
    const { merchant } = route.params || {};

    const handleLogout = () => {
        Alert.alert("Logout", "Are you sure?", [
            { text: "Cancel", style: "cancel" },
            { text: "Logout", onPress: () => navigation.replace("Login") }
        ]);
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Image
                    source={{ uri: 'https://ui-avatars.com/api/?name=' + (merchant?.business_name || 'Merchant') + '&background=6200EE&color=fff&size=128' }}
                    style={styles.avatar}
                />
                <Text style={styles.name}>{merchant?.business_name}</Text>
                <Text style={styles.id}>Merchant ID: {merchant?.id}</Text>
            </View>

            <View style={styles.section}>
                <TouchableOpacity style={styles.item}>
                    <Icon name="store" type="material" color="#555" />
                    <Text style={styles.itemText}>Business Details</Text>
                    <Icon name="chevron-right" type="material" color="#ccc" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.item}>
                    <Icon name="settings" type="material" color="#555" />
                    <Text style={styles.itemText}>Settings</Text>
                    <Icon name="chevron-right" type="material" color="#ccc" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.item}>
                    <Icon name="help" type="material" color="#555" />
                    <Text style={styles.itemText}>Help & Support</Text>
                    <Icon name="chevron-right" type="material" color="#ccc" />
                </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
                <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f9f9f9' },
    header: { alignItems: 'center', padding: 30, backgroundColor: 'white', marginBottom: 20 },
    avatar: { width: 80, height: 80, borderRadius: 40, marginBottom: 15 },
    name: { fontSize: 22, fontWeight: 'bold', color: '#333' },
    id: { color: '#888', marginTop: 5 },
    section: { backgroundColor: 'white', paddingHorizontal: 20 },
    item: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
    itemText: { flex: 1, marginLeft: 15, fontSize: 16, color: '#333' },
    logoutBtn: { margin: 20, backgroundColor: '#ffebee', padding: 15, borderRadius: 10, alignItems: 'center' },
    logoutText: { color: '#d32f2f', fontWeight: 'bold', fontSize: 16 }
});
