import {ANONYMOUS_CLIENT, ANONYMOUS_USER, LoginRequest, User} from "../types/user.model";
import {useState} from "react";

const BASE_URL: string = "http://localhost:8000/api";

const [user, setUser] = useState(ANONYMOUS_USER);
const [client, setClient] = useState(ANONYMOUS_CLIENT);

export const login = async (credential) => {
    const response = await fetch(`${BASE_URL}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(credential)
    });
    const data = await response.json();
    const user = {...data.data.user, jwtToken: data.authorisation.token};
    setUser(user);
    localStorage.setItem('user', JSON.stringify(user));
};

export const register = async (request) => {
    const response = await fetch(`${BASE_URL}/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(request)
    });
    const data = await response.json();
    const user = {...data.data.user, jwtToken: data.authorisation.token};
    setUser(user);
    localStorage.setItem('user', JSON.stringify(user));
};

export const logout = async () => {
    await fetch(`${BASE_URL}/logout`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    });
    setUser(ANONYMOUS_USER);
    localStorage.removeItem('user');
};

export const me = async () => {
    const response = await fetch(`${BASE_URL}/me`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    });
    const data = await response.json();
    const client = {...data.data.client};
    setClient(client);
};

export const updateClient = async (request) => {
    const response = await fetch(`${BASE_URL}/me`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(request)
    });
    const data = await response.json();
    const client = {...data.data.client};
    setClient(client);
};

export const refreshToken = async () => {
    const response = await fetch(`${BASE_URL}/refresh`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    });
    const data = await response.json();
    const user = {...data.user, jwtToken: data.authorisation.token};
    setUser(user);
};