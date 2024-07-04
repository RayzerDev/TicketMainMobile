import {View, Text, StyleSheet, TouchableOpacity, Modal, ActivityIndicator} from "react-native";
import {Template} from "./Template";
import React, {useEffect, useState} from "react";
import {Reservation} from "../types";
import {Card, Button} from "react-native-paper";
import {fetchReservations, getQRCode} from "../api/ReservationAPI";
import QRCode from "react-native-qrcode-svg";

export const Billets = () => {
    const [reservations, setReservations] = useState<Reservation[]>([]);
    const [qrCode, setQrCode] = useState<string>(null);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchReservations().then((data) => {
            setReservations(data);
            setIsLoading(false);
        }).catch(error => {
            console.error(error);
            setIsLoading(false);
        });

    }, []);


    const handlePress = async (reservationId: number) => {
        try {
            const response = await getQRCode(reservationId);
            setQrCode(response.qr_code);
            setIsModalVisible(true);
        } catch (error) {
            console.error(error);
        }
    };

    if (isLoading) {
        return <ActivityIndicator size="large" color="#0000ff"/>;
    }

    return (
        <Template>
            {reservations.map((reservation, index) => (
                <TouchableOpacity key={index} onPress={() => handlePress(reservation.id)}>
                    <Card style={styles.container}>
                        <Card.Content>
                            <Text variant="h5" component="div">
                                {reservation.evenement.titre}
                            </Text>
                            <Text sx={{mb: 1.5}} color="text.secondary">
                                {reservation.evenement.type}
                            </Text>
                            <Text sx={{mb: 1.5}} color="text.secondary">
                                {reservation.statut}
                            </Text>
                            <Text variant="body2">
                                {reservation.nb_billets}
                            </Text>
                        </Card.Content>
                    </Card>
                </TouchableOpacity>
            ))}

            <Modal
                animationType="slide"
                transparent={false}
                visible={isModalVisible}
                onRequestClose={() => {
                    setIsModalVisible(!isModalVisible);
                }}
            >
                <View style={styles.centeredView}>
                    {qrCode && <QRCode
                        value={qrCode}
                        size={250}
                        color="black"
                        backgroundColor="white"
                        style={styles.qrCode}
                    />}
                    <Button mode="contained" onPress={() => setIsModalVisible(!isModalVisible)} style={{margin: 10}}>
                        Fermer
                    </Button>
                </View>
            </Modal>
        </Template>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '90%',
        alignSelf: 'center',
        marginTop: '2%'
    },
    qrCode: {
        width: 400,
        height: 400,
    },
    centeredView: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 22
    },
    modalView: {
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        width: '90%',
        height: '50%',
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "white",
    },
});