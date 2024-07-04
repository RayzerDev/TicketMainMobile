import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, TextInput, Button } from 'react-native';
import { Template } from "./Template";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../navigation/RootNavigation";
import { Artiste, Prix } from "../types";
import {authService} from "../services/AuthService";

// Define the ReservationModal component here or import it if it's in another file
const ReservationModal = ({ visible, onClose, prix }) => {
    const [quantite, setQuantite] = useState<string>('');

    const reserver = () => {
        const quantiteNumber = Number(quantite);
        if (quantiteNumber > 0 && quantiteNumber <= prix.places_restantes) {
            onClose();
            console.log("Réserver");
        } else {
            console.log('Quantité invalide');
        }
    };

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={modalStyles.centeredView}>
                <View style={modalStyles.modalView}>
                    <Text>Catégorie : {prix.categorie}</Text>
                    <Text>Nombre total de places : {prix.nombre}</Text>
                    <Text>Places restantes : {prix.places_restantes}</Text>
                    <Text>Prix unitaire : {prix.valeur}</Text>
                    <TextInput
                        style={modalStyles.input}
                        placeholder="Quantité"
                        keyboardType="numeric"
                        value={quantite}
                        onChangeText={setQuantite}
                    />
                    <Button title="Réserver" onPress={reserver} />
                    <Button title="Fermer" onPress={onClose} />
                </View>
            </View>
        </Modal>
    );
};

const EventDetails = ({ route }) => {
    const { event } = route.params;
    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedPrix, setSelectedPrix] = useState<Prix | null>(null);

    const openModal = (prix: Prix) => {
        setSelectedPrix(prix);
        setModalVisible(true);
    };

    const closeModal = () => {
        setModalVisible(false);
        setSelectedPrix(null);
    };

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
                            {
                                authService.user.id !== -1 && (
                                     <Button title="Réserver" onPress={() => openModal(prix)} />
                                )
                            }

                        </View>
                    ))}
                </View>
                {selectedPrix && (
                    <ReservationModal
                        visible={modalVisible}
                        onClose={closeModal}
                        prix={selectedPrix}
                    />
                )}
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

const modalStyles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalView: {
        margin: 20,
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 35,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    input: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        marginBottom: 10,
        paddingHorizontal: 10,
        width: 200,
    },
});

export default EventDetails;
