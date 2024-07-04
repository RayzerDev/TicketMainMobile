import { Reservation } from "../types";
import { authService } from '../services/AuthService';

const BASE_URL = "http://192.168.130.10:8000/api/reservations"

export const fetchReservations = async (): Promise<Reservation[]> => {
    const url = `${BASE_URL}/client/${authService.client.id}`
    return fetch(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${authService.user.jwtToken}`
        },
    })
        .then(response => response.json())
        .then(data => {
            if (Object.keys(data).includes("error")) {
                return Promise.reject(new Error(data.error));
            } else {
                console.log(data)
                return data as Reservation[];
            }
        })
        .catch(error => Promise.reject(new Error(error.message)));
};

export const getQRCode = async (reservationId): Promise<String> => {
    const url = `${BASE_URL}/generate-qr-code/${reservationId}`
    return fetch(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${authService.user.jwtToken}`
        },
    })
        .then(response => response.json())
        .then(data => {
            if (Object.keys(data).includes("error")) {
                return Promise.reject(new Error(data.error));
            } else {
                return data;
            }
        })
        .catch(error => Promise.reject(new Error(error.message)));
};

export const verifyQRCode = async (content): Promise<any> => {
    const url = `${BASE_URL}/verify-qr-code`
    console.log(JSON.stringify({qr_code: content}))
    return fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${authService.user.jwtToken}`
        },
        body: JSON.stringify({qr_code: content})
    })
        .then(response => response.json())
        .then(data => {
            if (Object.keys(data).includes("error")) {
                return Promise.reject(new Error(data.error));
            } else {
                return data;
            }
        })
        .catch(error => Promise.reject(new Error(error.message)));
};
