import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useContext, useState } from 'react'
import { ThemeContext } from '../../context/ThemeContext';
import { auth } from '../../firebase.config';
import {  signInWithEmailAndPassword } from 'firebase/auth';
import { useRouter } from 'expo-router';

export default function Loginp() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState<any>(null);

    const router = useRouter();
    const { theme, themeStyles } = useContext(ThemeContext);
    const current = themeStyles[theme]; 

    // Higher Order Functions
    const handleInputChange = (setter: any) => (value: any) => {
        setter(value);
        if (errorMessage) {
            setErrorMessage(null);
        }
    }

    const handleLogin = () => {
        signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            const user = userCredential.user;

            if (user.emailVerified) {
              Alert.alert('Login Successful!');
              router.push('/(tabs)/tasks');
            }
            else {
              setErrorMessage('Please verfiy your email before login')
            }
            setEmail('')
            setPassword('')
        })
        .catch((error) => {
            const errorMsg = error.message;
            setErrorMessage(errorMsg);
        })     
    }

  return (
    <View className={`flex-1 justify-center items-center px-6 ${
        theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'
      }`}>
      <Text className='text-3xl font-bold text-indigo-600 mb-6'>Login</Text>

      <View className={`w-full border border-gray-200 rounded-2xl p-4 shadow-md ${
          theme === 'dark' ? 'bg-black/40' : 'bg-white'
        }`}>

        <View className='w-full mt-4 mb-4'>
            <TextInput 
                placeholder='Enter Your Email'
                placeholderTextColor={theme === 'dark' ? '#6B7280' : '#9CA3AF'}
                value={email}
                onChangeText={handleInputChange(setEmail)}
                keyboardType='email-address'
                autoCapitalize='none'
                className={`border border-gray-300 rounded-lg w-full p-4 mb-4 ${
                    theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
                  }`}
            />
        </View>

        <View className='w-full mb-4'>
            <TextInput 
                placeholder='Enter Your Password'
                placeholderTextColor={theme === 'dark' ? '#6B7280' : '#9CA3AF'}
                value={password}
                onChangeText={handleInputChange(setPassword)}
                secureTextEntry
                className={`border border-gray-300 rounded-lg w-full p-4 mb-4 ${
                    theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
                  }`}
                />
        </View>
        {
          errorMessage && (
            <Text className='text-red-500 mb-4 text-center'>{errorMessage}</Text>
          )
        }
        <TouchableOpacity
          onPress={handleLogin}
          className='bg-indigo-500 py-3 px-10 mb-4 rounded-lg shadow-md w-full'
          >
          <Text className='text-center text-white text-lg font-semibold'>Login</Text>
        </TouchableOpacity>
      </View>


      <View className='justify-center items-center mt-4'>
        <Text className={` ${theme === 'dark' ? 'text-white' : 'text-gray-600'} `}>Dont have an account?  {''}
            <Text className='text-indigo-500 font-semibold' onPress={() => {router.push('/components/sign-up')}}>Sign up</Text>
        </Text>
      </View>

      <View className='justify-center items-center mt-3'>
        <Text className='text-indigo-500 font-semibold' onPress={() => {router.push('/')}}>Back to Home</Text>
      </View>

    </View>
  )
}
