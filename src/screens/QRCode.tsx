import {PermissionsAndroid, Alert, Platform, Text, StyleSheet, SafeAreaView, ScrollView} from "react-native";
import React, {useState} from "react";
import {Template} from "./Template";
import {Header, NavigationMenu} from "../components";
import {verifyQRCode} from "../api/ReservationAPI";

export const QRCode = () => {
    const [isScanning, setIsScanning] = useState(true);

    let useCameraDevice, useCameraPermission, Camera, useCodeScanner;

    if (Platform.OS === 'android') {
        const visionCamera = require("react-native-vision-camera");
        useCameraDevice = visionCamera.useCameraDevice;
        useCameraPermission = visionCamera.useCameraPermission;
        useCodeScanner = visionCamera.useCodeScanner;
        Camera = visionCamera.Camera;
    }

    async function requestCameraPermission() {
        try {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.CAMERA,
                {
                    title: "Permission de caméra",
                    message: "Cette application a besoin de votre permission pour utiliser la caméra",
                    buttonNeutral: "Demander plus tard",
                    buttonNegative: "Annuler",
                    buttonPositive: "OK"
                }
            );
            if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                console.log("Vous pouvez utiliser la caméra");
            } else {
                console.log("Permission de caméra refusée");
            }
        } catch (err) {
            console.warn(err);
        }
    }

    function PermissionsPage() {
        Alert.alert(
            "Permission de caméra requise",
            "Cette application a besoin de votre permission pour utiliser la caméra",
            [
                {
                    text: "Refuser",
                    onPress: () => console.log("Permission refusée"),
                    style: "cancel"
                },
                {text: "OK", onPress: () => requestCameraPermission()}
            ],
            {cancelable: false}
        );
        return null;
    }

    function NoCameraDeviceError() {
        Alert.alert(
            "Aucun appareil photo trouvé",
            "Veuillez vérifier que votre appareil dispose d'une caméra",
            [
                {text: "OK", onPress: () => console.log("OK Pressed")}
            ],
            {cancelable: false}
        );
        return null;
    }

    if (Platform.OS !== 'android') {
        return <Template>
            <Text>Scanneur QRCode non disponible.</Text>
        </Template>;
    }
    const device = useCameraDevice('back')
    const {hasPermission} = useCameraPermission()
    const codeScanner = useCodeScanner({
        codeTypes: ['qr', 'ean-13'],
        onCodeScanned: async (codes) => {
            setIsScanning(false);
            try {
                const response = await verifyQRCode(codes[0].value);
                console.log(response);
                Alert.alert(
                    "Succès",
                    response.message,
                    [
                        {text: "OK", onPress: () => setIsScanning(true)}
                    ],
                    {cancelable: false}
                );
            } catch (error) {
                console.error(error);
            }
        }
    });

    if (!hasPermission) return <PermissionsPage/>
    if (device == null) return <NoCameraDeviceError/>
    return (
        <SafeAreaView style={styles.container}>
            <Header/>
            {isScanning && (
                <Camera
                    device={device}
                    video
                    isActive={true}
                    codeScanner={codeScanner}
                    style={StyleSheet.absoluteFill}
                />
            )}
            <NavigationMenu/>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'space-between'
    }
});