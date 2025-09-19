import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const RestaurantMenu = ({ route, navigation }) => {
  const { item: restaurant } = route.params;

  const menu = restaurant.ingredients.map((ingredient, index) => ({
    id: index.toString(),
    name: ingredient,
    price: `$${(Math.random() * 5 + 1).toFixed(2)}`,
  }));

  const [quantities, setQuantities] = useState(
    menu.reduce((acc, item) => {
      acc[item.id] = 0;
      return acc;
    }, {})
  );

  const increaseQty = (id) => {
    setQuantities((prev) => ({ ...prev, [id]: prev[id] + 1 }));
  };

  const decreaseQty = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: prev[id] > 0 ? prev[id] - 1 : 0,
    }));
  };

  const handleAddToCart = (menuItem) => {
    const quantity = quantities[menuItem.id];
    if (quantity > 0) {
      const cartItem = {
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        item: menuItem,
        quantity,
      };
      console.log('Added to cart:', cartItem);
      navigation.navigate('Cart', { cartItem });
    } else {
      alert('Please select at least 1 quantity');
    }
  };

  const renderMenuItem = ({ item: menuItem }) => (
    <View style={styles.menuItem}>
      <Text style={styles.menuItemName}>{menuItem.name}</Text>
      <Text style={styles.menuItemPrice}>{menuItem.price}</Text>

      <View style={styles.quantityContainer}>
        <TouchableOpacity onPress={() => decreaseQty(menuItem.id)} style={styles.qtyButton}>
          <Text style={styles.qtyText}>-</Text>
        </TouchableOpacity>
        <Text style={styles.qtyNumber}>{quantities[menuItem.id]}</Text>
        <TouchableOpacity onPress={() => increaseQty(menuItem.id)} style={styles.qtyButton}>
          <Text style={styles.qtyText}>+</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.cartButton}
        onPress={() => handleAddToCart(menuItem)}
      >
        <Text style={styles.cartButtonText}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.restaurantName}>{restaurant.name}</Text>
      <FlatList
        data={menu}
        renderItem={renderMenuItem}
        keyExtractor={(menuItem) => menuItem.id}
      />
    </View>
  );
};

export default RestaurantMenu;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },
  restaurantName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  menuItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  menuItemName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  menuItemPrice: {
    fontSize: 16,
    color: 'gray',
    marginBottom: 10,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  qtyButton: {
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 5,
    marginHorizontal: 10,
  },
  qtyText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  qtyNumber: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  cartButton: {
    backgroundColor: 'purple',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  cartButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
