import { createStackNavigator } from "@react-navigation/stack";
import TomatoScreen from "../screens/TomatoScreen";
import PurpleScreen from "../screens/PurpleScreen";
import GoldScreen from "../screens/GoldScreen";

const Stack = createStackNavigator();

function MainStackNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="TomatoScreen" component={TomatoScreen} />
            <Stack.Screen name="GoldScreen" component={GoldScreen} />
            <Stack.Screen name="PurpleScreen" component={PurpleScreen} />
        </Stack.Navigator>
    )
}

export default MainStackNavigator;