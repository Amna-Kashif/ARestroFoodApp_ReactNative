import 'react-native-gesture-handler';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import Toast from 'react-native-toast-message';

import Login from './src/components/Login';
import Signup from './src/components/Signup';
import Welcome from './src/screens/Welcome';
import TabNavigation from './config/TabNavigation';

import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CardContext';

import Home from './src/screens/Home';
import Cart from './src/screens/CartScreen';
import RestaurantMenu from './src/screens/RestrauntMenu';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  const { isLoggedIn } = useAuth();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isLoggedIn ? (
        <>
          <Stack.Screen name="TabNavigation" component={TabNavigation} />
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="Cart" component={Cart} />
          <Stack.Screen name="RestaurantMenu" component={RestaurantMenu} />
        </>
      ) : (
        <>
          <Stack.Screen name="Welcome" component={Welcome} />
          <Stack.Screen name="login" component={Login} />
          <Stack.Screen name="Signup" component={Signup} />
        </>
      )}
    </Stack.Navigator>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <NavigationContainer>
          <AppNavigator />
          <Toast />
        </NavigationContainer>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
