import { createStackNavigator } from "@react-navigation/stack";
import TomatoScreen from "../screens/TomatoScreen";
import PurpleScreen from "../screens/PurpleScreen";
import GoldScreen from "../screens/GoldScreen";

const Stack = createStackNavigator();

function MainStackNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen
                options={{ headerShown: false }}
                name="TomatoScreen" component={TomatoScreen} />
            <Stack.Screen options={{ headerShown: false }} name="GoldScreen" component={GoldScreen} />
            <Stack.Screen options={{ headerShown: false }} name="PurpleScreen" component={PurpleScreen} />
        </Stack.Navigator>
    )
}

export default MainStackNavigator;