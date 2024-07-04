import { Evenement } from "../types";

const BASE_URL = "http://192.168.130.10:8000/api"


const BASE_URL = "http://192.168.247.77:8000/api"

export const fetchEvents = async (): Promise<Evenement[]> => {
    const url = `${BASE_URL}/evenements`
    return fetchData(url);
};

export const fetchData = async (url: string): Promise<any> => {
    return fetch(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    })
        .then(response => response.json())
        .then(data => {
            if (Object.keys(data).includes("error")) {
                return Promise.reject(new Error(data.error));
            } else {
                return data.data as Event[];
            }
        })
        .catch(error => Promise.reject(new Error(error.message)));
}