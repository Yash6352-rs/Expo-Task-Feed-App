import { Alert, FlatList, Modal, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import { ThemeContext } from '../../context/ThemeContext';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { addDoc, collection, deleteDoc, doc, onSnapshot, query, updateDoc, where } from 'firebase/firestore';
import { auth, db } from '../../firebase.config';

export default function Tasks() {
  const currentUser = auth.currentUser
  const insets = useSafeAreaInsets();

  const [tasks, setTasks] = useState<any[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [input, setInput] = useState('');
  const { theme, themeStyles} = useContext(ThemeContext);
  const current = themeStyles[theme];

  useEffect(() => {
    const q = query(
      collection(db, 'tasks'),
      where("userId", "==", currentUser?.uid)
    );

    const unsubscibe = onSnapshot(q, (snapshot) => {
      
      // Converts Firestore docs → normal JS array
      const list = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTasks(list);
    })
    return unsubscibe;
  }, [])


  return (
    <View className={`flex-1 pt-12 px-4 ${
      theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'
      }`}
    >
      <Text className='font-bold text-indigo-600 text-3xl mb-6'>Tasks</Text>

        <FlatList 
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (

            <View
              className={`flex-row items-center justify-between rounded-2xl p-4 mb-3 ${
                theme === 'dark' ? 'bg-gray-800' : 'bg-white'
                }`}
              style={{ elevation: 3 }}
            >
              <View className='flex-row items-center flex-1'>
                <TouchableOpacity
                  onPress={async () => {
                    await updateDoc(doc(db, 'tasks', item.id), {
                      completed: !item.completed
                    });
                  }}
                  >
                  <Ionicons 
                    name={item.completed ? "checkbox" : "square-outline"}
                    size={24}
                    color='#6366f1'
                  />
                </TouchableOpacity>

                <Text className={`text-lg leading-6 ml-3 ${current.text}`}>{item.title}</Text>
              </View>

                { item.completed && (
                  <TouchableOpacity
                    onPress={async () => {
                      await deleteDoc(doc(db, 'tasks', item.id));                   
                    }}
                  >
                    <Ionicons name="trash-outline" size={22} color="red" />
                  </TouchableOpacity>
                  )
                }
            </View>
          )}
          contentContainerStyle={{ paddingBottom: 100}}
          />
            
          <TouchableOpacity 
            onPress={() => setModalVisible(true)}
            style= {{
              position: "absolute",
              bottom: insets.bottom+50,
              right: 20
            }}
            className='bg-indigo-600 w-14 h-14 rounded-full justify-center items-center'
          >
            <Ionicons name="add" size={28} color="white"/>
          </TouchableOpacity>

          
          <Modal visible={modalVisible} transparent animationType="slide">
            <View className='flex-1 justify-center items-center bg-black/40'>
              <View className='p-5 rounded-2xl w-80 bg-white'>

                <View className='flex-row justify-between ite-center mb-4'>
                  <Text className='text-lg font-semibold'>Add Task</Text>
                  <Ionicons name='close-circle-outline' size={24}
                    onPress={() => setModalVisible(false)}                
                  />

                </View>

                <TextInput 
                  placeholder='Enter task...'
                  placeholderTextColor={theme === 'dark' ? '#6B7280' : '#9CA3AF'}
                  value={input}
                  onChangeText={setInput}
                  className={`border p-2 rounded-lg mb-4 ${
                      theme === 'dark' ? 'border-gray-600 text-black' : 'border-gray-300' 
                    }`}
                />

                <TouchableOpacity
                  onPress={async () => {
                    if (!input.trim()) return;

                    await addDoc(collection(db, "tasks"), {
                      title: input,
                      completed: false,
                      userId: currentUser?.uid,
                      createdAt: new Date(),
                    });
                    Alert.alert('Success', 'Task Added Successfully');

                    setInput("");
                    setModalVisible(false);
                  }}
                  className='bg-indigo-600 p-3 rounded-lg'
                >
                  <Text className='text-white text-center font-semibold'>Add Task</Text>
                  </TouchableOpacity>
              </View>

            </View>
          </Modal>
      </View>
  )
}
