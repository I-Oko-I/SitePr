import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import { getLocStor_DT, changeLocStor_DT } from "./LocalStorage_TD"
import { useDispatch } from "react-redux"
import { RootState } from "./Store"

export type ItemType_TD = {
        task:string,
        status:boolean,
        date:number
    }
export type StateType_TD = {
    filter: string,
    data: ItemType_TD[]
}

export const baseInitialState : StateType_TD= {
    filter: "date",
    data: [
        {
        task: "Взять вилку",
        status: false,
        date:156548484567
        },
        {
        task: "Сделать",
        status: false,
        date:156548464567
        }
    ]
}



const slice_TDL = createSlice({
    name:"slice_TDL",
    initialState:baseInitialState,
    reducers:{
        add_TDL:(state,action: PayloadAction<ItemType_TD>)=>{

            return {...state,data: [...state.data, action.payload]}
        },
        delete_TDL: (state, action: PayloadAction<number>) => {

            return {...state,data:state.data.filter((_, id) => id !== action.payload)}
        },
        changeFilter_TDL:(state)=>{

            // let newAction = action.payload
            // PayloadAction всегда обрабатывает только по одному типу
            let filterList = ['date','toDoF']
            let id = filterList.indexOf(state.filter)
            let nextFilter = (state.filter===filterList[filterList.length - 1]) ? filterList[0] : filterList[id+1]
            let newArray = [...state.data]
            switch(nextFilter){
                case "date":
                    newArray = newArray.sort((a,b)=> Number(a.status) - Number(b.status))
                    break;
                case "toDoF":
                    newArray= newArray.sort((a,b)=> (a.date) - b.date)
                    break;

                default:
                    break
            }
            return {...state, data:newArray,filter:nextFilter}

        },
        changeStatus_TDL:(state,action: PayloadAction<number>)=>{
            let id = action.payload
            state.data[id].status = !(state.data[id].status)
            // Это immer?
        },
        
    }
})

export const {add_TDL, changeFilter_TDL, delete_TDL, changeStatus_TDL} = slice_TDL.actions
export default slice_TDL.reducer