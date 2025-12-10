import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { WebView } from 'react-native-webview';
import axios from 'axios';
import * as Speech from 'expo-speech';
import { useCart } from '../context/CartContext';
import { API_URL } from '../config';

export default function PaymentScreen({ route, navigation }) {
    const { merchant_id, initialAmount } = route.params;
    const [amount, setAmount] = useState(initialAmount ? initialAmount.toString() : '');
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(false);

    const createOrder = async () => {
        if (!amount) return;
        setLoading(true);
        try {
            const order_payload = {
                merchant_id: merchant_id, // Use dynamic merchant_id
                amount: parseFloat(amount),
                items: route.params?.items || null,
                address: route.params?.address || null
            };

            console.log("Sending Order:", order_payload); // Debug log

            const res = await axios.post(`${API_URL}/razorpay/create-order`, order_payload);
            setOrder(res.data);

            // If mock mode is returned true, handle success immediately
            if (res.data.is_mock) {
                handleSuccess(res.data);
            }

        } catch (error) {
            Alert.alert('Error', 'Failed to create order');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const { clearCart } = useCart();

    const handleSuccess = (orderData) => {
        // Clear Cart
        clearCart();

        Alert.alert('Success', 'Order Placed Successfully!', [
            { text: "Track Order", onPress: () => navigation.replace('OrderTracking') }
        ]);
    };

    if (order && !order.is_mock) {
        // Razorpay Checkout HTML
        const razorpayHTML = `
            <!DOCTYPE html>
            <html>
            <head>
                <meta name="viewport" content="width=device-width, initial-scale=1">
            </head>
            <body>
                <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
                <script>
                    var options = {
                        "key": "rzp_test_RpsIqcGDk204bz", 
                        "amount": "${order.amount * 100}",
                        "currency": "INR",
                        "name": "MiniPay Merchant",
                        "description": "Payment for Order #${order.order_id}",
                        "order_id": "${order.order_id}",
                        "handler": function (response){
                            window.ReactNativeWebView.postMessage(JSON.stringify({
                                status: 'success',
                                payment_id: response.razorpay_payment_id,
                                order_id: response.razorpay_order_id,
                                signature: response.razorpay_signature
                            }));
                        },
                        "theme": {
                            "color": "#6200EE"
                        }
                    };
                    var rzp1 = new Razorpay(options);
                    rzp1.on('payment.failed', function (response){
                        window.ReactNativeWebView.postMessage(JSON.stringify({
                            status: 'failed',
                            error: response.error
                        }));
                    });
                    rzp1.open();
                </script>
            </body>
            </html>
        `;

        return (
            <WebView
                originWhitelist={['*']}
                source={{ html: razorpayHTML }}
                onMessage={(event) => {
                    const data = JSON.parse(event.nativeEvent.data);
                    if (data.status === 'success') {
                        handleSuccess(order);
                    } else {
                        Alert.alert('Failed', 'Payment Failed');
                        setOrder(null);
                    }
                }}
                style={{ flex: 1 }}
            />
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Enter Amount (INR)</Text>
            <TextInput
                style={styles.input}
                value={amount}
                onChangeText={setAmount}
                keyboardType="numeric"
                placeholder="e.g. 500"
            />
            <TouchableOpacity style={styles.button} onPress={createOrder} disabled={loading}>
                {loading ? <ActivityIndicator color="white" /> : <Text style={styles.buttonText}>Pay Now</Text>}
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: 'white' },
    label: { fontSize: 18, marginBottom: 10 },
    input: { fontSize: 24, padding: 10, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, marginBottom: 20 },
    button: { backgroundColor: '#00C853', padding: 15, borderRadius: 8, alignItems: 'center' },
    buttonText: { color: 'white', fontSize: 20, fontWeight: 'bold' }
});
