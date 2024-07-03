import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {Billets, Evenements, Home, Profil} from "../screens";

export type RootStackParamList = {
    Home: undefined,
    Profil: undefined,
    Evenements: undefined,
    Billets: undefined,
}

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
    return (
        <Stack.Navigator initialRouteName={'Home'}>
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="Profil" component={Profil} />
            <Stack.Screen name="Evenements" component={Evenements} />
            <Stack.Screen name="Billets" component={Billets} />
        </Stack.Navigator>
    );
}