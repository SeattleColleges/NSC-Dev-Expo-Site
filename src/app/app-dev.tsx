import { Stack } from 'expo-router';
import { View } from 'react-native';
import Navbar from '../components/Navbar';
import AboutPage from './(pages)/about';

export default function AppDevPage() {
  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen options={{ headerShown: false }} />
      <Navbar />
      <AboutPage />
    </View>
  );
}
