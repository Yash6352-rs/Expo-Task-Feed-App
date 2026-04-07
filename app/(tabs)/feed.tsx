import { Text, View, ActivityIndicator, FlatList, RefreshControl, TouchableOpacity, Modal, TextInput, Alert } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import { ThemeContext } from '../../context/ThemeContext';
import axios from 'axios';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Feed() {
  const [quotes, setQuotes] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    quote: '',
    author: ''
  });

  const handleInput = (field: any, value: any) => {
    setFormData({ ...formData, [field]: value});
  };
  
  const insets = useSafeAreaInsets();
  const [modalVisible, setModalVisible] = useState(false); 

  const { theme, themeStyles} = useContext(ThemeContext);
  const current = themeStyles[theme];

  const fetchQuotes = async () => {
    try {
      setLoading(true);
      const res = await axios.get('http://192.168.1.164:3000/quotes');
      setQuotes(res.data);

    } catch (error) {
      console.log('Error', error);

    } finally {
      setLoading(false);
    }
  };
  
  const onRefresh = async () => {
    setRefreshing(true);
    await fetchQuotes();
    setRefreshing(false);
  }
  
  useEffect(() => {
    fetchQuotes();
  },[]);

  const addQuote = async () => {
    try {
      await axios.post('http://192.168.1.164:3000/quotes', formData);
      Alert.alert('Success', 'Quote added successfully');
      fetchQuotes();

      setFormData({ quote: '', author: ''});
      setModalVisible(false);
    } catch (error) {
      Alert.alert('Error', 'Failed to add quote');
      console.error(error);
    }
  }

  const handleEdit = (item: any) => {
    setFormData({
      quote: item.quote,
      author: item.author
    });

    setEditingId(item.id);
    setModalVisible(true);    
  }

  const updateQuote = async () =>  {
    try {
      await axios.patch(`http://192.168.1.164:3000/quotes/${editingId}`,
        {
          ...formData.quote && { quote: formData.quote },
          ...formData.author && { author: formData.author },
        }
      );
      Alert.alert('Success', 'Quote Updated Succesfully');

      setFormData({ quote: '', author: '' });
      setEditingId(null);
      setModalVisible(false);
      fetchQuotes();
    } catch (error) {
      Alert.alert('Error', 'Failed to update quote');
      console.error(error);
    }
  }

  const deleteQuote = async (id: any) => {
    try {
      console.log("Deleting:", id);
      await axios.delete(`http://192.168.1.164:3000/quotes/${id}`);
      Alert.alert('Deleted', 'Quote deleted successfully');
      fetchQuotes();

    } catch (error:any) {
      Alert.alert('Error', 'Failed to delete');
      console.log(error);
    }
  }

  const handleMore = (item: any) => {
    Alert.alert(
      "Options",
      "What do you want to do?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Edit", onPress: () => {handleEdit(item)} },
        { text: "Delete", onPress: () => {deleteQuote(item.id)} } ,
      ]
    )
  }

  if (loading) {
    return (
      <View className='flex-1 justify-center items-center'>
        <ActivityIndicator size="large" color="#4f46e5" />
      </View>
    )
  }

  return (
    <View className={`flex-1 pt-12 px-4 ${
        theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'
      }`}
    >
      <Text className='font-bold text-indigo-600 text-3xl mb-6'>Feed</Text>

      <FlatList 
        data={quotes}
        keyExtractor={(_, index) => index.toString()}
        refreshControl={ <RefreshControl refreshing={refreshing} onRefresh={onRefresh}/>}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View
            className={`rounded-2xl p-5 mb-4 border ${
              theme === 'dark' ? 'bg-gray-800 border-gray-600' : 'bg-white border-gray-200'
            }`}
            style={{ elevation: 4 }}
          >
            <View className='flex-row justify-between items-center mb-3'>
              <Text className={`text-lg leading-6 ${current.text}`}>“{item.quote}”</Text>
              <MaterialIcons name="more-vert" size={24} color="gray" onPress={() => handleMore(item)} />
            </View>

            <Text className='text-indigo-500 font-semibold'>- {item.author}</Text>
          </View>

        )}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      <TouchableOpacity
        onPress={() => {setModalVisible(true)}}
        style = {{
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
          <View className='p-7 rounded-2xl w-full bg-white'>
            
            <View className='flex-row justify-between items-center mb-4'>
              <Text className='text-lg font-semibold'>{editingId ? 'Update Quote' : 'Add Quote'}</Text>
              <Ionicons name='close-circle-outline' size={24} 
                onPress={() => {
                  setModalVisible(false);
                  setEditingId(null);
                }}
              />
            </View>
              
            <TextInput 
              placeholder='Enter quote...'
              placeholderTextColor={theme === 'dark' ? '#6B7280' : '#9CA3AF'}
              value={formData.quote}
              onChangeText={(text) => handleInput('quote', text)}
              className={`border p-2 rounded-lg mb-5 ${
                theme === 'dark' ? 'border-gray-600 text-black' : 'border-gray-300'}`}
            />

            <TextInput 
              placeholder='Enter author name...'
              placeholderTextColor={theme === 'dark' ? '#6B7280' : '#9CA3AF'}
              value={formData.author}
              onChangeText={(text) => handleInput('author', text)}
              className={`border p-2 rounded-lg mb-5 ${
                theme === 'dark' ? 'border-gray-600 text-black' : 'border-gray-300'}`}
            />

            <TouchableOpacity 
              onPress={() => {
                if (editingId) {
                  updateQuote();
                } else {
                  addQuote();
                }
              }}
              className='bg-indigo-600 p-3 rounded-lg'
            >
              <Text className='text-white text-center font-semibold'>{editingId ? 'Update Quote' : 'Add Quote'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  )
 }
