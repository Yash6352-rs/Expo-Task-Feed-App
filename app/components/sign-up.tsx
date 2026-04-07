import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useContext, useState } from 'react'
import { ThemeContext } from '../../context/ThemeContext';
import { auth, db } from '../../firebase.config';
import { createUserWithEmailAndPassword, sendEmailVerification } from 'firebase/auth';
import { addDoc, collection } from 'firebase/firestore';
import { useRouter } from 'expo-router';

export default function SignUp() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState<any>(null);
    const [emailSent, setEmailSent] = useState<any>(false);

    const router = useRouter();
    const { theme, themeStyles } = useContext(ThemeContext);

    // Higher Order Functions
    const handleInputChange = (setter: any) => (value: any) => {
        setter(value);
        if (errorMessage) {
            setErrorMessage(null);
        }
    }

    const handleSignup = () => {
        createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            const user = userCredential.user;

            // store extra data
            addDoc(collection(db, 'users'), {
                uid: user.uid,
                name: name,
                email: email,
            })

            sendEmailVerification(user)
            .then(() => {
                Alert.alert('Verification email sent! Please check you inbox')
            })
            .catch((error) => {
                setErrorMessage('Error sending verfication email');
            })
            setName('')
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
          }`}
    >
      <Text className='text-3xl font-bold text-indigo-600 mb-4'>Sign-up</Text>
      
        <View className={`w-full border border-gray-200 rounded-2xl p-4 shadow-md ${
                theme === 'dark' ? 'bg-black/40' : 'bg-white'
            }`}
        >
            
        <View className='w-full mt-4 mb-4'>
            <TextInput 
                placeholder='Enter Your Name'
                placeholderTextColor={theme === 'dark' ? '#6B7280' : '#9CA3AF'}
                value={name}
                onChangeText={handleInputChange(setName)}
                className={`border border-gray-300 rounded-lg w-full p-4 mb-4 ${
                    theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'
                  }`}
            />
        </View>

        <View className='w-full mb-4'>
            <TextInput 
                placeholder='Enter Your Email'
                placeholderTextColor={theme === 'dark' ? '#6B7280' : '#9CA3AF'}
                value={email}
                onChangeText={handleInputChange(setEmail)}
                keyboardType='email-address'
                autoCapitalize='none'
                secureTextEntry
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
        {
            !emailSent && (
                <TouchableOpacity
                onPress={handleSignup}
                className='bg-indigo-500 py-3 px-10 rounded-lg shadow-md w-full'
                >
                    <Text className='text-center text-white text-lg font-semibold'>Sign up</Text>
                </TouchableOpacity>
            )
        }
        {
            emailSent && (
                <Text className={`${theme === 'dark' ? 'text-white' : 'text-black'}`}>A verification email has been sent to your email address. Please verify your email before login!</Text>
            )
        }
        </View>

      <View className='justify-center items-center mt-4'>
        <Text className={`${theme === 'dark' ? 'text-white' : 'text-gray-600'}`}>Already have an account?  {''}
            <Text className='text-indigo-500 font-semibold' onPress={() => {router.push('/components/log-in')}}>Login</Text>
        </Text>
      </View>

      <View className='justify-center items-center mt-3'>
        <Text className='text-indigo-500 font-semibold' onPress={() => {router.push('/')}}>Back to Home</Text>
      </View>

      </View>
  )
}
