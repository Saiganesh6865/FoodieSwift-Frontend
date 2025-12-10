import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, Image, TextInput } from 'react-native';
import axios from 'axios';
import { API_URL } from '../config';
import ProductCard from '../components/ProductCard';
import { Icon } from 'react-native-elements';

export default function CatalogScreen({ navigation }) {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await axios.get(`${API_URL}/products/`);
            setProducts(res.data);
            setFilteredProducts(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (text) => {
        setSearch(text);
        if (text) {
            const newData = products.filter(item => {
                const itemData = item.name ? item.name.toUpperCase() : ''.toUpperCase();
                const textData = text.toUpperCase();
                return itemData.indexOf(textData) > -1;
            });
            setFilteredProducts(newData);
        } else {
            setFilteredProducts(products);
        }
    };

    const ListHeader = () => (
        <View>
            {/* Restaurant Banner */}
            <View style={styles.bannerContainer}>
                <Image
                    source={{ uri: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&auto=format&fit=crop&q=60' }}
                    style={styles.bannerImage}
                />
                <View style={styles.overlay} />
                <View style={styles.restInfo}>
                    <Text style={styles.restName}>Burger King</Text>
                    <Text style={styles.restMeta}>American • Fast Food • Burgers</Text>
                    <View style={styles.ratingRow}>
                        <View style={styles.ratingBadge}>
                            <Text style={styles.ratingText}>4.5</Text>
                            <Icon name="star" type="material" size={12} color="white" />
                        </View>
                        <Text style={styles.deliveryTime}>30-40 mins • 2 km</Text>
                    </View>
                </View>
            </View>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
                <Icon name="search" type="material" color="#888" />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search for dishes..."
                    value={search}
                    onChangeText={handleSearch}
                />
            </View>

            <Text style={styles.sectionTitle}>Recommended</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            {loading ? (
                <ActivityIndicator size="large" color="#6200EE" />
            ) : (
                <FlatList
                    data={filteredProducts}
                    keyExtractor={item => item.id.toString()}
                    renderItem={({ item }) => <ProductCard product={item} />}
                    numColumns={2}
                    columnWrapperStyle={{ justifyContent: 'space-between' }}
                    ListHeaderComponent={ListHeader}
                    contentContainerStyle={{ paddingBottom: 20 }}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    bannerContainer: { height: 200, position: 'relative', marginBottom: 15 },
    bannerImage: { width: '100%', height: '100%' },
    overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.3)' },
    restInfo: { position: 'absolute', bottom: 15, left: 15 },
    restName: { fontSize: 28, fontWeight: 'bold', color: 'white', marginBottom: 5 },
    restMeta: { color: '#eee', fontSize: 14, marginBottom: 8 },
    ratingRow: { flexDirection: 'row', alignItems: 'center' },
    ratingBadge: { flexDirection: 'row', backgroundColor: '#00C853', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, marginRight: 10, alignItems: 'center' },
    ratingText: { color: 'white', fontWeight: 'bold', marginRight: 2, fontSize: 12 },
    deliveryTime: { color: 'white', fontWeight: 'bold', fontSize: 12 },

    searchContainer: { flexDirection: 'row', backgroundColor: 'white', marginHorizontal: 15, padding: 10, borderRadius: 8, alignItems: 'center', elevation: 2, marginBottom: 20 },
    searchInput: { flex: 1, marginLeft: 10, fontSize: 16 },

    sectionTitle: { fontSize: 20, fontWeight: 'bold', marginLeft: 15, marginBottom: 15, color: '#333' }
});
