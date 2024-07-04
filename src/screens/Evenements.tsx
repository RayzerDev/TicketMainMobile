import {useNavigation} from "@react-navigation/native";
import {StackNavigationProp} from "@react-navigation/stack";
import {RootStackParamList} from "../navigation/RootNavigation";
import {Evenement} from "../types";
import React, {useEffect, useState} from "react";
import {fetchEvents} from "../api/EventAPI";
import {Template} from "./Template";
import {Card} from "react-native-paper";
import {StyleSheet, Text} from "react-native";


export const Evenements = () => {
    const [events, setEvents] = useState<Evenement[]>([]);
    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

    useEffect(() => {
        fetchEvents().then((data) => {
            setEvents(data);
        }).catch(error => console.error(error));
    }, []);

    return (
        <Template>
            {events.map((event, index) => (
                <TouchableOpacity
                    key={index}
                    style={styles.container}
                    onPress={() => navigation.navigate('EventDetails', { event } )}
                >
                    <Text style={styles.title}>
                        {event.titre}
                    </Text>
                    <Text style={styles.subtitle}>
                        {event.type}
                    </Text>
                    <Text style={styles.description}>
                        {event.description}
                    </Text>
                </TouchableOpacity>
                <Card key={index} style={styles.container}>
                    <Card.Title title={event.titre} subtitle={event.type}/>
                    <Card.Content>
                        <Text variant="body2">
                            {event.description}
                        </Text>
                    </Card.Content>
                </Card>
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