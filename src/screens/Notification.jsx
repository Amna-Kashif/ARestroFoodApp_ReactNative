import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';

const NotificationItem = ({ icon, title, subtitle }) => (
  <View style={styles.item}>
    <Image source={icon} style={styles.icon} />
    <View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  </View>
);

const NotificationScreen = () => {
  return (
   <ScrollView style={styles.container}>
  <Text style={styles.header}>Notifications</Text>

  <Text style={styles.section}>Today</Text>
  <NotificationItem
    icon={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2o86IDNmk8t6E2yl-5LPK401pby8B2BX0Vg&s' }}
    title="Your order is on the way"
    subtitle="Arriving at 9:05PM"
  />
  <NotificationItem
    icon={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaxw1RnNRxVD-Rx--aGQZrUpz-p3ib7B3EjA&s' }}
    title="You've earned a new badge"
    subtitle="Check it out"
  />

  <Text style={styles.section}>Yesterday</Text>
  <NotificationItem
    icon={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdWnuNXZozEPtTdXZ4wdMIPVGT8aiWFelh1w&s' }}
    title="Delivered"
    subtitle="at 6:35PM"
  />
  <NotificationItem
    icon={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0EbtAMkvjstpwiT8oSwwiPDJXVpC_KAaHdw&s' }}
    title="Delivered"
    subtitle="at 7:58PM"
  />
  <NotificationItem
    icon={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeppWFB1nXpQg_ZMU89EhXgN2SgYfaEUia4Q&s' }}
    title="Delivered"
    subtitle="at 9:51PM"
  />
</ScrollView>

  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  section: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 10,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  icon: {
    width: 48,
    height: 48,
    marginRight: 12,
    borderRadius: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
  },
});

export default NotificationScreen;