import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Template } from "./Template";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../navigation/RootNavigation";
import { Artiste, Prix } from "../types";

const EventDetails = ({ route }) => {
    const { event } = route.params;
    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

    return (
        <Template>
            <View style={styles.container}>
                <TouchableOpacity onPress={() => navigation.navigate('Evenements')}>
                    <Text style={styles.backButton}>Revenir à la liste des événements</Text>
                </TouchableOpacity>
                <Text style={styles.title}>{event.titre}</Text>
                <Text style={styles.subtitle}>{event.type}</Text>
                <Text style={styles.description}>{event.description}</Text>
                <Text style={styles.label}>Date :</Text>
                <Text style={styles.info}>{event.date_event}</Text>
                <Text style={styles.label}>Lieu :</Text>
                <Text style={styles.info}>{event.lieu_id}</Text>
                <Text style={styles.label}>Artistes :</Text>
                <View style={styles.listContainer}>
                    {event.artistes.map((artiste: Artiste, index: number) => (
                        <View key={index} style={styles.listItem}>
                            <Text style={styles.artistName}>{artiste.nom}</Text>
                            <Text style={styles.artistGenre}>{artiste.genre}</Text>
                        </View>
                    ))}
                </View>
                <Text style={styles.label}>Prix :</Text>
                <View style={styles.listContainer}>
                    {event.prix.map((prix: Prix, index: number) => (
                        <View key={index} style={styles.listItem}>
                            <Text style={styles.priceCategory}>{prix.categorie}</Text>
                            <Text style={styles.priceInfo}>{prix.nombre} places - {prix.valeur} €</Text>
                        </View>
                    ))}
                </View>
            </View>
        </Template>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 18,
        marginBottom: 10,
    },
    description: {
        fontSize: 16,
        marginBottom: 20,
    },
    backButton: {
        color: '#007BFF', // Couleur bleue
        fontSize: 16,
        marginBottom: 20,
        textDecorationLine: 'underline', // Souligné
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 10,
    },
    info: {
        fontSize: 16,
        marginBottom: 10,
    },
    listContainer: {
        marginBottom: 20,
    },
    listItem: {
        marginBottom: 10,
    },
    artistName: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    artistGenre: {
        fontSize: 14,
        fontStyle: 'italic',
    },
    priceCategory: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    priceInfo: {
        fontSize: 14,
    },
});

export default EventDetails;
