import { Image, TouchableOpacity, View, Text, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { styles } from '../../style'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import Feather from 'react-native-vector-icons/Feather'
import Fontisto from 'react-native-vector-icons/Fontisto'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import axios from 'axios'
import { TextInput } from 'react-native-paper'
import { useNavigation } from '@react-navigation/native'
import Toast from 'react-native-toast-message';


const Signup = () => {
    const navigation = useNavigation()

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [mobile, setMobile] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)

    const nameVerify = name.length > 1
    const emailVerify = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    const mobileVerify = /^[0-9]{10}$/.test(mobile)
    const passwordVerify = password.length >= 6

    const handleSubmit = () => {
        if (nameVerify && emailVerify && mobileVerify && passwordVerify) {
            const userData = { name, email, mobile, password };

            axios
                .post('http://192.168.35.47:3000/signup', userData)
                .then((res) => {
                    if (res.data?.message === 'Signup successful') {
                        Toast.show({
                            type: 'success',
                            text1: 'Signup Successful',
                        });
                        navigation.navigate('login');
                    } else {
                        Toast.show({
                            type: 'error',
                            text1: 'Signup Failed',
                            text2: res.data?.message || 'Something went wrong',
                        });
                    }
                })
                .catch((err) => {
                    if (err.response) {
                        Toast.show({
                            type: 'error',
                            text1: 'Server Error',
                            text2: err.response.data?.message || err.message,
                        });
                    } else if (err.request) {
                        Toast.show({
                            type: 'error',
                            text1: 'Network Error',
                            text2: 'No response from server',
                        });
                    } else {
                        Toast.show({
                            type: 'error',
                            text1: 'Error',
                            text2: err.message,
                        });
                    }
                });
        } else {
            Toast.show({
                type: 'error',
                text1: 'Please fill all fields properly',
            });
        }
    };



    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
            <View style={styles.mainContainer}>
                <View style={styles.loginContainer}>
                    <Image
                        source={require('../../assets/signup.png')}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                    <Text style={styles.text_header}>Sign Up</Text>

                    <View style={styles.action}>
                        <FontAwesome name="user-o" color="#420475" style={styles.smallIcon} />
                        <TextInput placeholder="Name" style={styles.textInput} onChangeText={setName} />
                        {name.length > 0 && (
                            nameVerify
                                ? <Feather name="check-circle" color="green" size={20} />
                                : <MaterialIcons name="error" color="red" size={22} />
                        )}
                    </View>

                    <View style={styles.action}>
                        <Fontisto name="email" color="#420475" style={styles.smallIcon} />
                        <TextInput placeholder="Email" style={styles.textInput} onChangeText={setEmail} />
                        {email.length > 0 && (
                            emailVerify
                                ? <Feather name="check-circle" color="green" size={20} />
                                : <MaterialIcons name="error" color="red" size={22} />
                        )}
                    </View>

                    <View style={styles.action}>
                        <FontAwesome name="mobile" color="#420475" style={styles.smallIcon} />
                        <TextInput
                            placeholder="Mobile"
                            style={styles.textInput}
                            onChangeText={setMobile}
                            keyboardType="numeric"
                            maxLength={10}
                        />
                        {mobile.length > 0 && (
                            mobileVerify
                                ? <Feather name="check-circle" color="green" size={20} />
                                : <Feather name="x-circle" color="red" size={20} />
                        )}
                    </View>

                    <View style={styles.action}>
                        <FontAwesome name="lock" color="#420475" style={styles.smallIcon} />
                        <TextInput
                            placeholder="Password"
                            style={[styles.textInput, { flex: 1 }]}
                            onChangeText={setPassword}
                            secureTextEntry={!showPassword}
                        />
                        <TouchableOpacity onPress={() => setShowPassword(prev => !prev)}>
                            <Feather
                                name={showPassword ? 'eye' : 'eye-off'}
                                color={passwordVerify ? 'green' : 'red'}
                                size={23}
                                style={{ marginRight: 10 }}
                            />
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.buttonCont}>

                    <View style={styles.button}>
                        <TouchableOpacity style={styles.inBut} onPress={handleSubmit}>
                            <Text style={styles.textSign}>Sign Up</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.button}>
                        <TouchableOpacity style={styles.inBut} onPress={() => navigation.navigate('login')}>
                            <Text style={styles.textSign}>Login In</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </ScrollView>
    )
}

export default Signup
