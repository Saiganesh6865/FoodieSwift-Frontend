import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, Animated, Easing } from 'react-native';
import { Icon, Button } from 'react-native-elements';
import { SafeAreaView } from 'react-native-safe-area-context';

const STATUS_STEPS = [
    { id: 1, title: 'Order Placed', desc: 'We have received your order.', icon: 'receipt' },
    { id: 2, title: 'Restaurant Accepted', desc: 'The kitchen is preparing your food.', icon: 'kitchen' },
    { id: 3, title: 'Out for Delivery', desc: 'Rider is on the way!', icon: 'delivery-dining' },
    { id: 4, title: 'Delivered', desc: 'Enjoy your meal!', icon: 'check-circle' }
];

export default function OrderTrackingScreen({ route, navigation }) {
    const [currentStep, setCurrentStep] = useState(1);
    const fadeAnim = new Animated.Value(0);

    useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true
        }).start();

        // Simulate Order Progress
        const timer1 = setTimeout(() => setCurrentStep(2), 5000);  // Accepted after 5s
        const timer2 = setTimeout(() => setCurrentStep(3), 12000); // Out for delivery after 12s
        const timer3 = setTimeout(() => setCurrentStep(4), 20000); // Delivered after 20s

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
            clearTimeout(timer3);
        };
    }, []);

    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
            <View style={styles.mapPlaceholder}>
                <Image
                    source={{ uri: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=500&auto=format&fit=crop&q=60' }}
                    style={styles.mapImage}
                />
                <View style={styles.riderCard}>
                    <Image
                        source={{ uri: 'https://randomuser.me/api/portraits/men/32.jpg' }}
                        style={styles.riderAvatar}
                    />
                    <View>
                        <Text style={styles.riderName}>Rider: Sunil Kumar</Text>
                        <Text style={styles.riderInfo}>Hero Splendor • MH-12-AB-1234</Text>
                    </View>
                    <Icon name="phone" type="material" size={24} color="#00C853" containerStyle={styles.phoneIcon} />
                </View>
            </View>

            <View style={styles.timelineContainer}>
                <Text style={styles.header}>Track Order</Text>
                {STATUS_STEPS.map((step, index) => {
                    const active = currentStep >= step.id;
                    const isLast = index === STATUS_STEPS.length - 1;
                    return (
                        <View key={step.id} style={styles.stepRow}>
                            <View style={styles.stepIndicator}>
                                <View style={[styles.circle, active && styles.activeCircle]}>
                                    <Icon name={step.icon} type="material" size={16} color={active ? 'white' : '#ccc'} />
                                </View>
                                {!isLast && <View style={[styles.line, active && currentStep > step.id && styles.activeLine]} />}
                            </View>
                            <View style={styles.stepContent}>
                                <Text style={[styles.stepTitle, active && styles.activeText]}>{step.title}</Text>
                                <Text style={styles.stepDesc}>{step.desc}</Text>
                            </View>
                        </View>
                    );
                })}
            </View>

            {currentStep === 4 && (
                <Button
                    title="Order Again"
                    buttonStyle={styles.homeBtn}
                    onPress={() => navigation.navigate('Home')}
                />
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'white' },
    mapPlaceholder: { height: '35%', width: '100%', position: 'relative' },
    mapImage: { width: '100%', height: '100%', opacity: 0.8 },
    riderCard: { position: 'absolute', bottom: 20, left: 20, right: 20, backgroundColor: 'white', padding: 15, borderRadius: 12, flexDirection: 'row', alignItems: 'center', elevation: 5 },
    riderAvatar: { width: 50, height: 50, borderRadius: 25, marginRight: 15 },
    riderName: { fontWeight: 'bold', fontSize: 16 },
    riderInfo: { color: '#666', fontSize: 12 },
    phoneIcon: { marginLeft: 'auto', padding: 10, backgroundColor: '#e8f5e9', borderRadius: 20 },

    timelineContainer: { flex: 1, padding: 25, backgroundColor: 'white', borderTopLeftRadius: 30, borderTopRightRadius: 30, marginTop: -20 },
    header: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
    stepRow: { flexDirection: 'row', marginBottom: 25 },
    stepIndicator: { alignItems: 'center', marginRight: 15 },
    circle: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#eee', justifyContent: 'center', alignItems: 'center', zIndex: 2 },
    activeCircle: { backgroundColor: '#6200EE' },
    line: { width: 2, height: 40, backgroundColor: '#eee', marginTop: -5, marginBottom: -5, zIndex: 1 },
    activeLine: { backgroundColor: '#6200EE' },
    stepContent: { flex: 1, justifyContent: 'center' },
    stepTitle: { fontSize: 16, fontWeight: 'bold', color: '#888', marginBottom: 2 },
    activeText: { color: '#333' },
    stepDesc: { fontSize: 12, color: '#999' },
    homeBtn: { backgroundColor: '#6200EE', borderRadius: 10, marginTop: 10 }
});
