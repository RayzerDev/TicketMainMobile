import {useNavigation} from "@react-navigation/native";
import {StackNavigationProp} from "@react-navigation/stack";
import {RootStackParamList} from "../navigation/RootNavigation";
import {Image, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import React from "react";

export const Header = () => {
    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>()

    return (
        <View style={styles.headerContainer}>
            <TouchableOpacity onPress={() => navigation.navigate('Home')}>
                <Image source={require('../../assets/icons/home.png')} style={{width: 24, height: 24}} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Home')}>
                <Text style={styles.title}>Ticket Main</Text>
            </TouchableOpacity>
            <View style={{width: 24}}/>
        </View>
    );
};

const styles = StyleSheet.create({
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 10,
        backgroundColor: '#fff', // Changez la couleur selon votre thème
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },
});
