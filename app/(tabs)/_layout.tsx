import { useContext } from 'react'
import { ThemeContext } from '../../context/ThemeContext';
import { Tabs } from 'expo-router'
import Ionicons from '@expo/vector-icons/Ionicons';

export default function TabLayout() {
    const { theme } = useContext(ThemeContext);

  return (
    <Tabs
        screenOptions={{
            headerShown: false, 
            tabBarActiveTintColor: '#4f46e5',
            tabBarStyle: {
                backgroundColor: theme === 'dark' ? '#111827' : '#ffffff',
                position: 'absolute',
                paddingTop: 10,
                margin: 25,
                borderRadius: 15,
                height:60,
            }
        }}
    >
        <Tabs.Screen 
            name="tasks"
            options={{
                title: 'Tasks',
                tabBarIcon: ({ color, size }) => (
                    <Ionicons name="checkbox-outline" size={size} color={color} />
                )
            }}
        />

        <Tabs.Screen 
            name="feed"
            options={{
                title: 'Feed',
                tabBarIcon: ({ color, size }) => (
                    <Ionicons name="newspaper-outline" size={size} color={color} />
                )
            }}
        />

        <Tabs.Screen 
            name="profile"
            options={{
                title: 'Profile',
                tabBarIcon: ({ color, size }) => (
                    <Ionicons name="person-outline" size={size} color={color} />
                )
            }}
        />


    </Tabs>
  )
}