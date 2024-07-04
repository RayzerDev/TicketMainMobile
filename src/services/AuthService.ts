import {ANONYMOUS_CLIENT, ANONYMOUS_USER, Client, LoginRequest, RegisterRequest, User} from "../types/user.model";

export const BASE_URL: string = "http://localhost:8000/api";

interface RequestInit {
    method?: string;
    headers?: HeadersInit;
    body?: BodyInit | null;
    mode?: RequestMode;
    credentials?: RequestCredentials;
    cache?: RequestCache;
    redirect?: RequestRedirect;
    referrer?: string;
    integrity?: string;
    keepalive?: boolean;
    signal?: AbortSignal | null;
    window?: any;
}

class AuthService {

    user: User = ANONYMOUS_USER;
    client: Client = ANONYMOUS_CLIENT;

    login = async (loginRequest: LoginRequest) => {
        const response = await fetch(`${BASE_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(loginRequest)
        });
        const data = await response.json();
        const user = {...data.data.user, jwtToken: data.authorisation.token};
        this.user = user;
    };

    register = async (registerRequest: RegisterRequest) => {
        const response = await fetch(`${BASE_URL}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(registerRequest)
        });
        const data = await response.json();
        console.log("data : ", data);
        const user = {...data.data.user, jwtToken: data.authorisation.token};
        this.user = user;
    }

    logout = async () => {
        await fetch(`${BASE_URL}/logout`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${this.user.jwtToken}`
            }
        });
        this.user = ANONYMOUS_USER;
        this.client = ANONYMOUS_CLIENT;
    }

    me = async () => {
        const response = await fetch(`${BASE_URL}/me`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${this.user.jwtToken}`
            }
        });
        const data = await response.json();
        this.client = {...data.data.client};
    }

    updateClient = async (client: Client) => {
        const response = await fetch(`${BASE_URL}/clients/${client.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${this.user.jwtToken}`
            },
            body: JSON.stringify(client)
        });
        const data = await response.json();
        this.client = {...data.data.client};
    }
}

export const authService = new AuthService();
