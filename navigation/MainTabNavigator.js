import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Icon } from 'react-native-elements';
import { View, Text } from 'react-native';
import { useCart } from '../context/CartContext';

import CatalogScreen from '../screens/CatalogScreen';
import CartScreen from '../screens/CartScreen';
import HistoryScreen from '../screens/HistoryScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function MainTabNavigator({ route }) {
    const { merchant } = route.params;
    const { cartCount } = useCart();

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;
                    if (route.name === 'Home') iconName = 'restaurant-menu';
                    else if (route.name === 'Cart') iconName = 'shopping-cart';
                    else if (route.name === 'History') iconName = 'receipt';
                    else if (route.name === 'Profile') iconName = 'person';
                    return (
                        <View>
                            <Icon name={iconName} type="material" size={size} color={color} />
                            {route.name === 'Cart' && cartCount > 0 && (
                                <View style={{ position: 'absolute', right: -6, top: -3, backgroundColor: 'red', borderRadius: 6, width: 12, height: 12, justifyContent: 'center', alignItems: 'center' }}>
                                    <Text style={{ color: 'white', fontSize: 8, fontWeight: 'bold' }}>{cartCount}</Text>
                                </View>
                            )}
                        </View>
                    );
                },
                tabBarActiveTintColor: '#6200EE',
                tabBarInactiveTintColor: 'gray',
            })}
        >
            <Tab.Screen name="Home" component={CatalogScreen} initialParams={{ merchant }} options={{ title: 'Menu' }} />
            <Tab.Screen name="Cart" component={CartScreen} initialParams={{ merchant }} options={{ title: 'My Cart' }} />
            <Tab.Screen name="History" component={HistoryScreen} initialParams={{ merchant }} />
            <Tab.Screen name="Profile" component={ProfileScreen} initialParams={{ merchant }} />
        </Tab.Navigator>
    );
}
