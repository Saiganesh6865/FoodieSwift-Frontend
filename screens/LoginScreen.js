import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import axios from 'axios';
import { jwtDecode } from "jwt-decode";
import { API_URL } from '../config';

export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState('test@example.com');
    const [password, setPassword] = useState('password');
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        setLoading(true);
        try {
            console.log('Logging in to:', `${API_URL}/auth/login`);
            const response = await axios.post(`${API_URL}/auth/login`, {
                email,
                password
            });

            const { access_token } = response.data;
            const decoded = jwtDecode(access_token);
            const userId = decoded.user_id;

            // Fetch Merchant Details
            const merchantRes = await axios.get(`${API_URL}/merchant/user/${userId}`);
            const merchant = merchantRes.data;

            navigation.replace('MainApp', { merchant });

        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Login failed. Check console or credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>FoodieSwift Merchant</Text>
            <TextInput
                style={styles.input}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
            />
            <TextInput
                style={styles.input}
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />
            <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
                <Text style={styles.buttonText}>{loading ? 'Logging in...' : 'Login'}</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f5f5f5' },
    title: { fontSize: 28, fontWeight: 'bold', marginBottom: 30, textAlign: 'center', color: '#333' },
    input: { backgroundColor: 'white', padding: 15, borderRadius: 10, marginBottom: 15, borderWidth: 1, borderColor: '#ddd' },
    button: { backgroundColor: '#007AFF', padding: 15, borderRadius: 10, alignItems: 'center' },
    buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold' }
});
