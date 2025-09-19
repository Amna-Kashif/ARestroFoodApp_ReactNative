import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import HomeScreen from '../src/screens/Home';
import Profile from '../src/screens/Profile';
import HelpPage from '../src/screens/Help';
import OrderCompletedPage from '../src/screens/Order';
import NotificationScreen from '../src/screens/Notification';

const Tab = createBottomTabNavigator();

const TabNavigation = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarActiveTintColor: 'brown',
                tabBarInactiveTintColor: 'gray',
                tabBarStyle: { height: 60 },
                headerShown: false
            }}
        >
            <Tab.Screen name="Home" component={HomeScreen} options={{
                tabBarIcon: () => <AntDesign name="home" size={24} color="purple" />
            }} />
            <Tab.Screen name="Help" component={HelpPage} options={{
                tabBarIcon: () => <FontAwesome name="life-ring" size={24} color="purple" />
            }} />
            <Tab.Screen name="Order" component={OrderCompletedPage} options={{
                tabBarIcon: () => <AntDesign name="shoppingcart" size={24} color="purple" />
            }} />
            <Tab.Screen name="Profile" component={Profile} options={{
                tabBarIcon: () => <AntDesign name="user" size={24} color="purple" />
            }} />
            <Tab.Screen name="Notifications" component={NotificationScreen} options={{
                tabBarIcon: () => <MaterialIcons name="notifications-on" size={24} color="purple" />
            }} />
        </Tab.Navigator>
    );
};

export default TabNavigation;