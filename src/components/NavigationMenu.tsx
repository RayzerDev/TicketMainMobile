import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Image} from "react-native";
import {useNavigation} from '@react-navigation/native';
import {RootStackParamList} from "../navigation/RootNavigation";
import {StackNavigationProp} from "@react-navigation/stack";
import {authService} from "../services/AuthService";

export const NavigationMenu = () => {
    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
    const [value, setValue] = React.useState(0);

    return (
        <View style={styles.menuContainer}>
            <TouchableOpacity style={styles.button} onPress={() => {
                navigation.navigate('Evenements');
                setValue(0);
            }}>
                <Image source={require('../../assets/icons/event.png')} style={{width: 24, height: 24}}/>
                <Text style={styles.label}>Evenements</Text>
            </TouchableOpacity>

            {
                authService.user.id != -1 && authService.user.role == 'ACTIF' && (
                    <TouchableOpacity style={styles.button} onPress={() => {
                        navigation.navigate('Billets');
                        setValue(1);
                    }}>
                        <Image source={require('../../assets/icons/billet.png')} style={{width: 24, height: 24}}/>
                        <Text style={styles.label}>Billets</Text>
                    </TouchableOpacity>
                )
            }

            {
                authService.user.id != -1 && (authService.user.role == 'ADMIN' || authService.user.role == 'GESTIONNAIRE') && (
                    <TouchableOpacity style={styles.button} onPress={() => {
                        navigation.navigate('QRCode');
                        setValue(2);
                    }}>
                        <Image source={require('../../assets/icons/qr-code.png')} style={{width: 24, height: 24}}/>
                        <Text style={styles.label}>QRCode</Text>
                    </TouchableOpacity>
                )
            }

            <TouchableOpacity style={styles.button} onPress={() => {
                navigation.navigate('Profil');
                setValue(3);
            }}>
                <Image source={require('../../assets/icons/profile.png')} style={{width: 24, height: 24}}/>
                <Text style={styles.label}>Profil</Text>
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
        backgroundColor: '#FFFFFF', // Couleur de fond changée en blanc
    },
    button: {
        alignItems: 'center',
        padding: 10,
    },
    label: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#000',
    },
});