import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const ItemDetails = ({ route, navigation }) => {
  const { menuItem, restaurant } = route.params;
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    const cartItem = {
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      item: menuItem,
      quantity,
    };

    console.log('Added to cart:', cartItem);
    navigation.navigate('Cart');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.itemName}>{menuItem.name}</Text>
      <Text style={styles.itemPrice}>{menuItem.price}</Text>
      <Text style={styles.itemDescription}>Description: </Text>

      <Button title="Add to Cart" onPress={handleAddToCart} />
    </View>
  );
};

export default ItemDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemName: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  itemPrice: {
    fontSize: 20,
    color: 'gray',
    marginVertical: 10,
  },
  itemDescription: {
    fontSize: 16,
    marginVertical: 20,
  },
});
