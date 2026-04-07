import { Text, TouchableOpacity, View } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import { ThemeContext } from '../../context/ThemeContext';
import { auth, db } from '@/firebase.config';
import { collection, getDocs, onSnapshot, query, where } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { useRouter } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function Profile() {

  const [totalTasks, setTotalTasks]  = useState(0);
  const [completedTasks, setCompletedTasks]  = useState(0);

  const { theme, toggleTheme, themeStyles} = useContext(ThemeContext);
  const current = themeStyles[theme];

  const [userData, setUserData] = useState<any>(null);
  const router = useRouter();
  const currentUser = auth.currentUser;

  const fetchUser = async () => {
    if (currentUser) {
      const q = query(
        collection(db, 'users'),
        where('uid', '==', currentUser.uid)
      );

      const querySnapshot = await getDocs(q);
      querySnapshot.forEach((doc) => {
        setUserData(doc.data());
      })
    }
  }

  const fetchTasks = async () => {
    const q = query(
      collection(db, 'tasks'),
      where("userId", "==", currentUser?.uid)
    );

    onSnapshot(q, (snapshot) => {
      const tasks = snapshot.docs.map(doc => doc.data());
      setTotalTasks(tasks.length);

      const completed = tasks.filter(t => t.completed).length;
      setCompletedTasks(completed);
    })
  }

  useEffect(() => {
    fetchUser();
    fetchTasks();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    router.replace('/components/log-in');
  }

  const initial = userData?.name?.charAt(0).toUpperCase();

  return (
    <View 
      className={`flex-1 pt-12 px-4 ${
        theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'
      }`}
    >
      <View className='flex-row justify-between mb-5'>
      <Text className='font-bold text-indigo-600 text-3xl mb-6'>Profile</Text>
        <Ionicons 
          name={theme === 'dark' ? 'sunny' : 'moon'}
          size={25}
          color={theme === 'dark' ? '#fff' : '#000'}
          onPress={toggleTheme}  
        />  
      </View>

      <View className='items-center p-5 mb-2'>
        <View 
          className='h-32 w-32 rounded-full bg-indigo-500 justify-center items-center shadow-md'
        >
          <Text className='text-white text-3xl font-bold'>{initial}</Text>
        </View>
      </View>

      <View className={`w-fit rounded-2xl m-4 p-6 shadow-md ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <Text className={`text-lg text-center font-semibold mb-4 ${current.text}`}>{userData?.name}</Text>
        <Text className={`mb-2 text-center ${current.text}`}>{userData?.email}</Text>
      </View>

      <View className='flex-row justify-between p-6 gap-4'>

        <View className={`flex-1 h-32 justify-center items-center rounded-2xl p-7 shadow-md ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} `}>
          <Text className={`mb-2 text-center font-semibold ${current.text}`}>Total tasks</Text>
          <Text className={`mb-2 text-center ${current.text}`}>{totalTasks}</Text>
        </View>

        <View className={`h-32 justify-center items-center rounded-2xl p-7 shadow-md ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <Text className={`mb-2 text-center font-semibold ${current.text}`}>Completed tasks</Text>
          <Text className={`mb-2 text-center ${current.text}`}>{completedTasks}</Text>
        </View>

      </View>

        <TouchableOpacity 
          className='m-6 bg-red-400 px-6 py-3 rounded-xl'
          onPress={handleLogout}
        >
          <Text className={`text-center ${current.text}`}>Logout</Text>
        </TouchableOpacity>

    </View>
  )
}
