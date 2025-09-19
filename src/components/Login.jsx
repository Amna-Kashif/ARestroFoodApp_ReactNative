import { View, Text, Image, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { styles } from '../../style';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';
import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import Toast from 'react-native-toast-message';


const Login = () => {
  const navigation = useNavigation();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = () => {
    if (!email || !password) {
      Toast.show({
        type: 'error',
        text1: 'Please enter both email and password',
      });
      return;
    }

    axios.post('http://192.168.35.47:3000/login', { email, password })
      .then(res => {
        if (res.data.status === 'ok') {
          Toast.show({
            type: 'success',
            text1: 'Login Successful',
          });
          login();
        } else {
          Toast.show({
            type: 'error',
            text1: 'Invalid email or password',
          });

        }
      })
      .catch(Toast.show({
        type: 'error',
        text1: 'Something went wrong', }));
  };

return (
  <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps={'always'}>
    <View style={{ backgroundColor: 'white' }}>
      <View style={styles.logoContainer}>
        <Image style={styles.logo} source={require('../../assets/login.png')} />
      </View>

      <View style={styles.loginContainer}>
        <Text style={styles.text_header}>Login</Text>

        <View style={styles.action}>
          <FontAwesome name="user-o" color="#420475" style={styles.smallIcon} />
          <TextInput
            placeholder="Email"
            style={styles.textInput}
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <View style={styles.action}>
          <FontAwesome name="lock" color="#420475" style={styles.smallIcon} />
          <TextInput
            placeholder="Password"
            style={[styles.textInput, { flex: 1 }]}
            value={password}
            secureTextEntry={!showPassword}
            onChangeText={setPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(prev => !prev)}>
            <Feather
              name={showPassword ? 'eye' : 'eye-off'}
              color={'#420475'}
              size={23}
              style={{ marginRight: 10 }}
            />
          </TouchableOpacity>
        </View>

        <View style={{ justifyContent: 'flex-end', alignItems: 'flex-end', marginTop: 8, marginRight: 10 }}>
          <Text style={{ color: '#420475', fontWeight: '700' }}>Forgot Password?</Text>
        </View>
      </View>

      <View style={styles.button}>
        <TouchableOpacity style={styles.inBut} onPress={handleSubmit}>
          <Text style={styles.textSign}>Log in</Text>
        </TouchableOpacity>

        <View style={{ padding: 15 }}>
          <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#919191' }}>----Or Continue as----</Text>
        </View>

        <View style={styles.bottomButton}>
          <View style={{ alignItems: 'center', justifyContent: 'center' }}>
            <TouchableOpacity style={styles.inBut2} onPress={() => alert('No Guest User')}>
              <FontAwesome name="user-circle-o" color="white" style={styles.smallIcon2} />
            </TouchableOpacity>
            <Text style={styles.bottomText}>Guest</Text>
          </View>

          <View style={{ alignItems: 'center', justifyContent: 'center' }}>
            <TouchableOpacity style={styles.inBut2} onPress={() => navigation.navigate('signup')}>
              <FontAwesome name="user-plus" color="white" style={[styles.smallIcon2, { fontSize: 30 }]} />
            </TouchableOpacity>
            <Text style={styles.bottomText}>Sign Up</Text>
          </View>

          <View style={{ alignItems: 'center', justifyContent: 'center' }}>
            <TouchableOpacity style={styles.inBut2} onPress={() => alert('Coming Soon')}>
              <FontAwesome name="google" color="white" style={[styles.smallIcon2, { fontSize: 30 }]} />
            </TouchableOpacity>
            <Text style={styles.bottomText}>Google</Text>
          </View>

          <View style={{ alignItems: 'center', justifyContent: 'center' }}>
            <TouchableOpacity style={styles.inBut2} onPress={() => alert('Coming Soon')}>
              <FontAwesome name="facebook-f" color="white" style={[styles.smallIcon2, { fontSize: 30 }]} />
            </TouchableOpacity>
            <Text style={styles.bottomText}>Facebook</Text>
          </View>

        </View>
      </View>
    </View>
  </ScrollView>
);
};

export default Login;