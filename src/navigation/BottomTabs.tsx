import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import GoldScreen from '../screens/GoldScreen';
import TomatoScreen from '../screens/TomatoScreen';
import PurpleScreen from '../screens/PurpleScreen';
import { Entypo } from '@expo/vector-icons';


const Tab = createBottomTabNavigator();

export default function MyTabs() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: 'tomato',
                tabBarInactiveTintColor: 'Black',
                tabBarStyle: { backgroundColor: 'lightblue' },
                tabBarLabelStyle: { fontSize: 18 },
            }}
        >
            <Tab.Screen options={{ title: 'Gold', tabBarIcon: () => <Entypo name="home" size={24} color="black" /> }} name="GoldScreen" component={GoldScreen} />
            <Tab.Screen options={{ title: 'Tomato',  tabBarIcon: () => <Entypo name="chat" size={24} color="black" /> }} name="TomatoScreen" component={TomatoScreen} />
            <Tab.Screen options={{ title: 'Purple', tabBarIcon: () => <Entypo name="phone" size={24} color="black" /> }} name="PurpleScreen" component={PurpleScreen} />
        </Tab.Navigator>
    );
}