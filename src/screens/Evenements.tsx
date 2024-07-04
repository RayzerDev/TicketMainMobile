import React, { useEffect, useState } from "react";
import { fetchEvents } from "../api/EventAPI";
import { Event } from "../types";
import {Template} from "./Template";
import {StyleSheet, View, Text} from "react-native";


export const Evenements = () => {
    const [events, setEvents] = useState<Event[]>([]);

    useEffect(() => {
        fetchEvents().then((data) => {
            setEvents(data);
        }).catch(error => console.error(error));
    }, []);

    return (
        <Template>
            {events.map((event, index) => (
                <View key={index} style={styles.container}>
                    <Text style={styles.title}>
                        {event.titre}
                    </Text>
                    <Text style={styles.subtitle}>
                        {event.type}
                    </Text>
                    <Text style={styles.description}>
                        {event.description}
                    </Text>
                </View>
            ))}
        </Template>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '90%',
        alignSelf: 'center',
        marginTop: '2%',
        borderWidth: 1,
        padding: '2%',
        borderRadius: 5,
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'space-around',
        gap: 10,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    description: {
        fontSize: 14,
    },
    subtitle: {
        fontSize: 16,
        fontWeight: 'semibold',
    }
});