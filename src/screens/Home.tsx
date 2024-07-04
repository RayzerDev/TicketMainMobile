import {View, Text, StyleSheet} from "react-native";
import React from "react";
import {Template} from "./Template";
import {useNavigation} from "@react-navigation/native";
import {StackNavigationProp} from "@react-navigation/stack";
import {RootStackParamList} from "../navigation/RootNavigation";
import {authService} from "../services/AuthService";

export const Home = () => {

    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

    return (
        <Template>
            <View style={styles.container}>
                {
                    authService.user.id !== -1 ? (
                        <Text style={styles.title}>Bonjour {authService.user.name} !</Text>
                    ) : (
                        <Text style={styles.title}>Bienvenue sur l'application mobile de TicketMain</Text>
                    )
                }
            </View>
        </Template>
    )
}

const styles = StyleSheet.create({
    container: {
        width: '90%',
        alignSelf: 'center',
        marginTop: '2%',
        padding: '2%',
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'space-around',
        gap: 10,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },
})