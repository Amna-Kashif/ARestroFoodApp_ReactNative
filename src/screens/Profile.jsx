import { StyleSheet, Text, View, Button } from 'react-native';
import React from 'react';
import { useAuth } from '../../context/AuthContext';

const Profile = () => {
  const { user, logout } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile Screen</Text>

      {user ? (
        <View style={styles.infoContainer}>
          <Text style={styles.infoText}>Name: {user.name}</Text>
          <Text style={styles.infoText}>Email: {user.email}</Text>
          <Text style={styles.infoText}>Mobile: {user.mobile}</Text>
        </View>
      ) : (
        <Text style={styles.infoText}>No user data available.</Text>
      )}

      <Button title="Logout" color="brown" onPress={logout} />
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  infoContainer: { marginBottom: 30 },
  infoText: { fontSize: 16, marginBottom: 10 }
});
