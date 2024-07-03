import {Button, View, StyleSheet, TouchableOpacity, Text} from "react-native";
import { useNavigation } from '@react-navigation/native';
import {RootStackParamList} from "../navigation/RootNavigation";
import {StackNavigationProp} from "@react-navigation/stack";
import React from "react";

export const NavigationMenu = () => {

    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

    return (
        <View style={styles.menuContainer}>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Profil')}>
                <Text style={styles.buttonText}>Profil</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Evenements')}>
                <Text style={styles.buttonText}>Evenements</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Billets')}>
                <Text style={styles.buttonText}>Billets</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    menuContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        padding: 10,
        backgroundColor: '#F2F2F2',
    },
    button: {
        backgroundColor: '#F2F2F2',
        padding: 10,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: '#000',
    },
    buttonText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
    },
});