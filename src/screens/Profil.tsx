import React, {useState, useEffect} from 'react';
import {useForm} from 'react-hook-form';
import {View, Text, TextInput, Button, StyleSheet} from 'react-native';
import {authService} from '../services/AuthService';
import {LoginRequest, RegisterRequest} from "../types/user.model";
import {Reservation} from "../types";
import {Template} from "./Template";

export const Profil = () => {
    const [mode, setMode] = useState<'login' | 'register'>('login');
    const {register, handleSubmit, setValue, watch, formState: {errors}} = useForm<FormValues>();
    const [isLogged, setIsLogged] = useState(false);

    type FormValues = {
        email: string;
        nom?: string;
        prenom?: string;
        adresse?: string;
        ville?: string;
        code_postal?: string;
        password: string;
        reservations: Reservation[];
    };

    useEffect(() => {
        const checkAuthStatus = async () => {
            const currentUser = authService.user;
            if (currentUser.id !== -1) {
                setIsLogged(true);
            }
        };
        checkAuthStatus();
    }, []);

    useEffect(() => {
        register('email', {required: true});
        register('nom', {required: mode === 'register'});
        register('prenom', {required: mode === 'register'});
        register('adresse', {required: mode === 'register'});
        register('ville', {required: mode === 'register'});
        register('code_postal', {required: mode === 'register'});
        register('password', {required: true});
    }, [register, mode]);

    const onSubmit = async (data: FormValues) => {
        try {
            if (mode === 'login') {
                await authService.login(data as LoginRequest);
                await authService.me();
                setIsLogged(true);
            } else if (mode === 'register' && data.adresse && data.code_postal && data.ville && data.nom && data.prenom) {

                let req: RegisterRequest = {
                    nom: data.nom,
                    prenom: data.prenom,
                    adresse: data.adresse,
                    ville: data.ville,
                    code_postal: data.code_postal,
                    email: data.email,
                    password: data.password,
                }
                await authService.register(req);
                await authService.me();
                setIsLogged(true)
            }
        } catch (error) {
            console.error('Error during authentication', error);
        }
    };

    return (
        <Template>
            {isLogged ? (
                <View style={styles.container}>
                    <Text style={styles.title}>Client Information</Text>
                    <Text style={styles.infoText}>Email: {authService.user.email}</Text>
                    <Text style={styles.infoText}>Rôle: {authService.user.role}</Text>
                    <Text style={styles.infoText}>Nom: {authService.client.nom}</Text>
                    <Text style={styles.infoText}>Prenom: {authService.client.prenom}</Text>
                    <Text style={styles.infoText}>Adresse: {authService.client.adresse}</Text>
                    <Text style={styles.infoText}>Ville: {authService.client.ville}</Text>
                    <Text style={styles.infoText}>Code Postal: {authService.client.code_postal}</Text>
                    <Button title="Logout" onPress={async () => {
                        await authService.logout();
                        setIsLogged(false);
                    }}/>
                </View>
            ) : (
                <View style={styles.container}>
                    <Text style={styles.title}>Profil</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Email"
                        onChangeText={text => setValue('email', text)}
                    />
                    {errors.email && <Text style={styles.errorText}>Email is required</Text>}
                    {mode === 'register' && (
                        <>
                            <TextInput
                                style={styles.input}
                                placeholder="Nom"
                                onChangeText={text => setValue('nom', text)}
                            />
                            {errors.nom && <Text style={styles.errorText}>Nom is required</Text>}
                            <TextInput
                                style={styles.input}
                                placeholder="Prenom"
                                onChangeText={text => setValue('prenom', text)}
                            />
                            {errors.prenom && <Text style={styles.errorText}>Prenom is required</Text>}
                            <TextInput
                                style={styles.input}
                                placeholder="Adresse"
                                onChangeText={text => setValue('adresse', text)}
                            />
                            {errors.adresse && <Text style={styles.errorText}>Adresse is required</Text>}
                            <TextInput
                                style={styles.input}
                                placeholder="Ville"
                                onChangeText={text => setValue('ville', text)}
                            />
                            {errors.ville && <Text style={styles.errorText}>Ville is required</Text>}
                            <TextInput
                                style={styles.input}
                                placeholder="Code Postal"
                                onChangeText={text => setValue('code_postal', text)}
                            />
                            {errors.code_postal && <Text style={styles.errorText}>Code Postal is required</Text>}
                        </>
                    )}
                    <TextInput
                        style={styles.input}
                        placeholder="Password"
                        onChangeText={text => setValue('password', text)}
                        secureTextEntry
                    />
                    {errors.password && <Text style={styles.errorText}>Password is required</Text>}
                    <Button title={mode === 'login' ? 'Login' : 'Register'} onPress={handleSubmit(onSubmit)}/>
                    <Button title={mode === 'login' ? 'Register' : 'Login'}
                            onPress={() => setMode(mode === 'login' ? 'register' : 'login')}/>
                </View>
            )}
        </Template>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },
    title: {
        fontSize: 24,
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        marginBottom: 10,
        paddingHorizontal: 10,
    },
    errorText: {
        color: 'red',
        marginBottom: 10,
    },
    infoText: {
        marginVertical: 10,

    }
});
