import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Image
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const OrderCompletedPage = ({ navigation }) => {
  const [rating, setRating] = useState(0);
  const orderId = Math.floor(Math.random() * 1000000);

  const handleAccept = () => {
    Alert.alert('Thank you!', 'Your order has been confirmed.');
    navigation.navigate('Home');
  };

  return (
    <View style={styles.container}>
       <View style={styles.mapContainer}>
        <Image
          source={{
            uri: 'https://developers.google.com/static/maps/images/landing/hero_maps_static_api.png',
          }}
          style={styles.mapImage}
        />
      </View>

      <View style={styles.statusContainer}>
        <Text style={styles.statusTitle}>Order Status</Text>
        <View style={styles.statusSteps}>
          {['Placed', 'Shipping', 'Delivered'].map((step, index) => (
            <View key={index} style={styles.statusStep}>
              <View style={[styles.statusCircle, index <= 1 && styles.activeCircle]}>
                <FontAwesome
                  name="check"
                  size={14}
                  color={index <= 1 ? '#fff' : '#bbb'}
                />
              </View>
              <Text style={[styles.statusLabel, index <= 1 && styles.activeLabel]}>
                {step}
              </Text>
              {index < 2 && <View style={styles.statusLine} />}
            </View>
          ))}
        </View>
      </View>

      <Text style={styles.title}>Thank You!</Text>
      <Text style={styles.subtitle}>Your order has been successfully placed.</Text>

      <TouchableOpacity style={styles.acceptBtn} onPress={handleAccept}>
        <Text style={styles.acceptText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
};

export default OrderCompletedPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  mapContainer: {
    height: 200,
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 20,
  },
  statusContainer: {
    marginBottom: 30,
    alignItems: 'center',
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  statusSteps: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusStep: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeCircle: {
    backgroundColor: '#6200ea',
  },
  statusLabel: {
    marginLeft: 5,
    marginRight: 10,
    fontSize: 14,
    color: '#999',
  },
  activeLabel: {
    color: '#000',
    fontWeight: '600',
  },
  statusLine: {
    width: 30,
    height: 2,
    backgroundColor: '#ccc',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    marginBottom: 20,
    textAlign: 'center',
  },
  orderBox: {
    backgroundColor: '#f3f3f3',
    padding: 15,
    borderRadius: 10,
    marginBottom: 25,
    alignItems: 'center',
  },
  orderLabel: {
    fontSize: 14,
    color: '#666',
  },
  orderId: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 5,
  },
  rateLabel: {
    fontSize: 16,
    marginBottom: 10,
    textAlign: 'center',
  },
  starContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 30,
  },
  star: {
    marginHorizontal: 5,
  },
  acceptBtn: {
    backgroundColor: '#6200ea',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  acceptText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  mapContainer: {
    width: '100%',
    height: 300,
    borderRadius: 12,
    marginBottom: 30,
    overflow: 'hidden', 
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },
});
