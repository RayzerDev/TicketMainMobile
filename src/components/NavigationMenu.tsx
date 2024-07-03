import {Button, View} from "react-native";
import { useNavigation } from '@react-navigation/native';
import {RootStackParamList} from "../navigation/RootNavigation";
import {StackNavigationProp} from "@react-navigation/stack";

export const NavigationMenu = () => {

    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>()

    return (
        <View>
            <Button title={'Home'} onPress={() => navigation.navigate("Home")} />
            <Button title={'Profil'} onPress={() => navigation.navigate('Profil')} />
            <Button title={'Evenements'} onPress={() => navigation.navigate('Evenements')} />
            <Button title={'Billets'} onPress={() => navigation.navigate('Billets')} />
        </View>
    );
}