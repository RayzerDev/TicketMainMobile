import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from "../navigation/RootNavigation";
import { StackNavigationProp } from "@react-navigation/stack";
import { Event, ConfirmationNumber, AccountBox } from "@mui/icons-material";

export const NavigationMenu = () => {
    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
    const [value, setValue] = React.useState(0);

    return (
        <View style={styles.menuContainer}>
            <TouchableOpacity style={styles.button} onPress={() => { navigation.navigate('Evenements'); setValue(0); }}>
                <Event />
                <Text style={styles.label}>Evenements</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={() => { navigation.navigate('Billets'); setValue(1); }}>
                <ConfirmationNumber />
                <Text style={styles.label}>Billets</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={() => { navigation.navigate('Profil'); setValue(2); }}>
                <AccountBox />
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