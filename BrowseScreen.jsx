// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   FlatList,
//   TextInput,
//   StyleSheet,
//   TouchableOpacity,
//   Image,
//   ActivityIndicator,
// } from 'react-native';
// import AntDesign from 'react-native-vector-icons/AntDesign';
// import axios from 'axios';

// const Browse = ({ navigation }) => {
//   const [search, setSearch] = useState('');
//   const [restaurants, setRestaurants] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     axios
//       .get('https://dummyjson.com/recipes')
//       .then((response) => {
//         setRestaurants(response.data.recipes); 
//         setLoading(false);
//       })
//       .catch((error) => {
//         console.error('Error fetching data:', error);
//         setLoading(false);
//       });
//   }, []);

//   const filteredData = restaurants.filter((item) =>
//     item.name.toLowerCase().includes(search.toLowerCase()) // Filter restaurants by name
//   );

//   const renderItem = ({ item }) => (
//     <TouchableOpacity
//       style={styles.card}
//       onPress={() => navigation.navigate('RestaurantMenu', { item })}
//     >
//       <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
//       <View style={styles.cardText}>
//         <Text style={styles.name}>{item.name}</Text>
//         <Text style={styles.time}>Delivery Time: {item.time}</Text>
//         <Text style={styles.time}>Rating: {item.rating}</Text>
//       </View>
//     </TouchableOpacity>
//   );

//   return (
//     <View style={styles.container}>
//       <View style={styles.header}>
//         <Text style={styles.headerText}>Browse Restaurants</Text>
//         <AntDesign name="shoppingcart" size={24} color="black" />
//       </View>

//       <TextInput
//         style={styles.searchBar}
//         placeholder="Search for a restaurant..."
//         value={search}
//         onChangeText={setSearch}
//       />

//       {loading ? (
//         <ActivityIndicator size="large" color="#000" />
//       ) : (
//         <FlatList
//           data={filteredData}
//           renderItem={renderItem}
//           keyExtractor={(item) => item.id.toString()}
//           contentContainerStyle={{ paddingBottom: 100 }}
//         />
//       )}
//     </View>
//   );
// };

// export default Browse;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 15,
//     backgroundColor: '#fff',
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingBottom: 10,
//     marginBottom: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: '#ccc',
//   },
//   headerText: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#333',
//   },
//   searchBar: {
//     borderWidth: 1,
//     borderColor: '#aaa',
//     padding: 10,
//     borderRadius: 8,
//     marginBottom: 15,
//     color: '#333',
//   },
//   card: {
//     flexDirection: 'column',
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#f0f0f0',
//     marginBottom: 15,
//     borderRadius: 10,
//     overflow: 'hidden',
//     padding: 10,
//     elevation: 3,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.2,
//     shadowRadius: 4,
//     height: 300,
//   },
//   image: {
//     width: 250,
//     height: 150,
//     borderRadius: 8,
//     marginBottom: 10,
//   },
//   cardText: {
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   name: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     textAlign: 'center',
//     color: '#333',
//   },
//   time: {
//     fontSize: 14,
//     color: '#777',
//     marginTop: 5,
//     textAlign: 'center',
//   },
// });
