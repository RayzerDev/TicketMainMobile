import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {Billets, Evenements, Home, Profil} from "../screens";

export type RootStackParamList = {
    Home: undefined,
    Profil: undefined,
    Evenements: undefined,
    Billets: undefined,
}

export const AppStack = createNativeStackNavigator<RootStackParamList>();

export const AppStackNavigation = () => {
    return (
        <AppStack.Navigator initialRouteName={"Home"}>
            <AppStack.Screen name={"Home"} component={Home} options={{ headerShown: false }} />
            <AppStack.Screen name={"Profil"} component={Profil} options={{ headerShown: false }} />
            <AppStack.Screen name={"Billets"} component={Billets} options={{ headerShown: false }} />
            <AppStack.Screen name={"Evenements"} component={Evenements} options={{ headerShown: false }} />
        </AppStack.Navigator>
    )
}