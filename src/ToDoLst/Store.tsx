import { configureStore } from "@reduxjs/toolkit"

import slice_TDL, { baseInitialState, StateType_TD } from "./TDLSlice"
import { changeLocStor_DT, getLocStor_DT } from "./LocalStorage_TD"

let initState_TDL=getLocStor_DT()


export const store = configureStore({
    reducer:{
        Slice_TDL:slice_TDL
    },
    preloadedState:initState_TDL
})


store.subscribe(()=>{changeLocStor_DT(undefined,store.getState())})

export type RootState = ReturnType<typeof store.getState>;