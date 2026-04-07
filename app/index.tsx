import { Pressable, Text, View } from "react-native";
import "../global.css";
import { ThemeContext } from "../context/ThemeContext";
import { useRouter } from "expo-router";
import { useContext } from "react";

export default function Index() {
  const router = useRouter();
  const { theme } = useContext(ThemeContext);

  return (
    <View className={`flex-1 justify-center items-center shadow-md rounded-lg p-6 w-full max-w-md ${
        theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'
      }`}
    >
      <Text className="text-indigo-600 text-4xl font-bold mb-3 text-center">Welcome!</Text>
      <Text className="text-indigo-600 text-base font-bold mb-5 text-center">Daily Tasks + Social Feed App</Text>
      <Text className={`text-lg mb-6 text-center ${
        theme === 'dark' ? 'text-white' : 'text-gray-700'}`}
      > Sign-Up or Login in app to use the amazing features</Text>

      <View className="flex-row justify-between">
        <Pressable
          className="bg-indigo-600 h-18 py-2 px-4 rounded-lg flex-1 mr-2"
          onPress={() => router.push('/components/sign-up')}
        >
          <Text className="text-white text-center text-lg font-bold">Sign-up</Text>
        </Pressable>

        <Pressable
          className="bg-indigo-600 py-2 px-4 rounded-lg flex-1 ml-2"
          onPress={() => router.push('/components/log-in')}
        >
          <Text className="text-white text-center text-lg font-bold">Login</Text>
        </Pressable>

      </View>
    </View>
  );
}