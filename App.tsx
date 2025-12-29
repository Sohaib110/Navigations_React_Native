import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import GoldScreen from './src/screens/GoldScreen';
import TomatoScreen from './src/screens/TomatoScreen';
import PurpleScreen from './src/screens/PurpleScreen';
import MainStackNavigator from './src/navigation/MainStackNavigator';
import { NavigationContainer } from '@react-navigation/native';
import MyTabs from './src/navigation/BottomTabs';

export default function App() {
  return (
    // <GoldScreen />
    // <TomatoScreen />
    // <PurpleScreen />
    <NavigationContainer>
      <MyTabs />
    </NavigationContainer>


  );
}

const styles = StyleSheet.create({});
