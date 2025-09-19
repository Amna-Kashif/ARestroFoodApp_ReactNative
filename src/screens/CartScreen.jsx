import React from 'react';
import { View, Text, FlatList, Button, StyleSheet, TouchableOpacity, Image } from 'react-native';

const Cart = ({ route, navigation }) => {
  const { cartItem } = route.params || {};

  const cart = cartItem ? [cartItem] : [];

  const handlePlaceOrder = () => {
    alert('Order placed successfully!');
    navigation.navigate('Order');
  };


const renderCartItem = ({ item }) => (
  <View style={styles.cartCard}>
    {/* <Image
      source={{ uri: item.item.image || 'https://via.placeholder.com/150' }}
      style={styles.itemImage}
      resizeMode="cover"
    /> */}
    <View style={styles.cardContent}>
      <Text style={styles.restaurantName}>{item.restaurantName}</Text>
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.item.name}</Text>
        <Text style={styles.itemPrice}>₹{item.item.price}</Text>
      </View>
      <Text style={styles.quantityText}>Quantity: {item.quantity}</Text>
    </View>
  </View>
);


  return (
    <View style={styles.container}>
      {cart.length > 0 ? (
        <>
          <FlatList
            data={cart}
            renderItem={renderCartItem}
            keyExtractor={(item, index) => index.toString()}
          />
          <TouchableOpacity style={styles.cartBtn} onPress={handlePlaceOrder}>
            <Text style={styles.cartBtnText}>Place Order </Text>
          </TouchableOpacity>
        </>
      ) : (
        <Text style={styles.emptyText}>Your cart is empty.</Text>
      )}
    </View>
  );
};

export default Cart;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#F5F5F5',
  },
  cartCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    elevation: 4, 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    height: 250,
    width: 100
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6200EE',
    marginBottom: 5,
  },
  itemDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '500',
    color: '#333',
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: '500',
    color: '#444',
  },
  quantityText: {
    fontSize: 14,
    color: '#666',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 18,
    color: 'gray',
  },
  cartBtn: {
    marginVertical: 20,
    backgroundColor: 'purple',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  cartBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});
