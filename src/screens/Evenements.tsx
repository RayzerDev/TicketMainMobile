import React, { useEffect, useState } from "react";
import { fetchEvents } from "../api/EventAPI";
import { Event } from "../types";
import {Template} from "./Template";
import {Box, Card, CardActions, CardContent, Typography} from "@mui/material";
import {StyleSheet} from "react-native";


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
                <Card key={index} style={styles.container}>
                    <CardContent>
                        <Typography variant="h5" component="div">
                            {event.titre}
                        </Typography>
                        <Typography sx={{ mb: 1.5 }} color="text.secondary">
                            {event.type}
                        </Typography>
                        <Typography variant="body2">
                            {event.description}
                        </Typography>
                    </CardContent>
                </Card>
            ))}
        </Template>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '90%',
        alignSelf: 'center',
        marginTop: '2%'
    }
});