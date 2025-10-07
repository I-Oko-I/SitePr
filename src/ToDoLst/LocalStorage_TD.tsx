import { RootState } from "./Store"
import { ItemType_TD, StateType_TD } from "./TDLSlice"

export {}

let key_LocalStorage : string = "Data_TDL"

export function changeLocStor_DT (key:string=key_LocalStorage,value:RootState) {
    localStorage.setItem(key, JSON.stringify(value))
    // try{if !(PrsData instanceof RootState) throw new TypeError();}
}

export function getLocStor_DT <T = object>(key:string=key_LocalStorage): T | undefined {
    // Значит <T = object> это <T | object>?
    let StrnData: string | null
    let PrsData : T | undefined = undefined

    try {
        StrnData = localStorage.getItem(key);

        if (StrnData === null) {throw TypeError}
        
        PrsData = JSON.parse(StrnData)
        if ( PrsData === undefined ) {throw TypeError}}
    catch (err) {if(err instanceof TypeError){return undefined}}

    return PrsData
}