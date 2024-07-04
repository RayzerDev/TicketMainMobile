import {useNavigation} from "@react-navigation/native";
import {StackNavigationProp} from "@react-navigation/stack";
import {RootStackParamList} from "../navigation/RootNavigation";
import {StyleSheet, Text, TouchableOpacity, View} from "react-native";
import React from "react";
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';

export const Header = () => {
    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>()

    return (
        <View style={styles.headerContainer}>
            <TouchableOpacity onPress={() => navigation.navigate('Home')}>
                <HomeOutlinedIcon />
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
