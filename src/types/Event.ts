import {Lieu} from "./Lieu";
import {Artiste} from "./Artiste";
import {Prix} from "./Prix";

export interface Event {
    'id' : number,
    'titre' : string,
    'type' : string,
    'description' : string,
    "date_event" : string,
    "lieu": Lieu,
    'artistes': Artiste[],
    'prix' : Prix[],
    'places_restantes' : number,
}