// import React from 'react';
// import { createDrawerNavigator } from '@react-navigation/drawer';
// import Home from '../src/screens/Home';
// import About from '../src/screens/About';
// import Profile from '../src/screens/Profile';
// import Albums from '../src/screens/Albums';
// import { NavigationContainer } from '@react-navigation/native';

// const Drawer = createDrawerNavigator();

// const DrawerNavigation = () => {
//   return (
//     // <NavigationContainer>
//     <Drawer.Navigator>
//       <Drawer.Screen name="Home" component={Home} />
//       <Drawer.Screen name="About" component={About} />
//       <Drawer.Screen name="Profile" component={Profile} />
//       <Drawer.Screen name="Albums" component={Albums} />
//     </Drawer.Navigator>

//     // </NavigationContainer>
//   );
// };

// export default DrawerNavigation;


import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Home from '../src/screens/Home';
import About from '../src/screens/About';
import Profile from '../src/screens/Profile';
import Albums from '../src/screens/Albums';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Drawer = createDrawerNavigator();

const DrawerNavigation = () => {
  const navigation = useNavigation();

  const handleLogout = async () => {
    // Clear the login data from AsyncStorage
    await AsyncStorage.removeItem('isLoggedIn');
    // Reset navigation stack and navigate to login screen
    navigation.reset({
      index: 0,
      routes: [{ name: 'login' }],
    });
  };

  return (
    <Drawer.Navigator>
      <Drawer.Screen name="Home" component={Home} />
      <Drawer.Screen name="About" component={About} />
      <Drawer.Screen name="Profile" component={Profile} />
      <Drawer.Screen name="Albums" component={Albums} />
      <Drawer.Screen name="Logout" component={() => (
        <View>
          <TouchableOpacity onPress={handleLogout}>
            <Text style={{ fontSize: 20, padding: 10, textAlign: 'center', color: '#420475' }}>Logout</Text>
          </TouchableOpacity>
        </View>
      )} />
    </Drawer.Navigator>
  );
};

export default DrawerNavigation;
