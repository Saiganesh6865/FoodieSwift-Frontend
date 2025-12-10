import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';

export default function HomeScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Welcome to FoodieSwift</Text>
                <Text style={styles.subtitle}>Your Favorite Food, Delivered Fast.</Text>
            </View>

            <View style={styles.buttonContainer}>
                <TouchableOpacity
                    style={[styles.button, styles.loginButton]}
                    onPress={() => navigation.navigate('Login')}
                >
                    <Text style={styles.loginText}>Login</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, styles.registerButton]}
                    onPress={() => navigation.navigate('Register')}
                >
                    <Text style={styles.registerText}>Create Account</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#ffffff', justifyContent: 'center', padding: 20 },
    header: { alignItems: 'center', marginBottom: 50 },
    title: { fontSize: 32, fontWeight: 'bold', color: '#6200EE', marginBottom: 10 },
    subtitle: { fontSize: 18, color: '#666' },
    buttonContainer: { width: '100%' },
    button: { padding: 18, borderRadius: 12, alignItems: 'center', marginBottom: 15 },
    loginButton: { backgroundColor: '#6200EE' },
    registerButton: { backgroundColor: 'white', borderWidth: 2, borderColor: '#6200EE' },
    loginText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
    registerText: { color: '#6200EE', fontSize: 18, fontWeight: 'bold' }
});
