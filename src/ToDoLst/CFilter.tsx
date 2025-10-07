import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import {add_TDL, changeFilter_TDL, ItemType_TD, StateType_TD} from "./TDLSlice"


export {}

export default function CStatictics(){

    const selectorfilter : StateType_TD["filter"]= useSelector((state:{Slice_TDL:StateType_TD}) => state.Slice_TDL.filter)
    // Так правильно, или излишне? Ведь state должет быть конкретным
    
    const dispatch = useDispatch()
    function addFunc_TDL (action:ItemType_TD) {dispatch(add_TDL(action))}
    let changeFilterFunc_TDL=()=>{dispatch(changeFilter_TDL())}
    type ButtonType = {
        value:string,
        onClick?: ()=>void

    }

    let testButFunc= ()=>{changeFilterFunc_TDL()}

    // console.log(selectorfilter)




    

    return(
        <>
            <button onClick={testButFunc}>{selectorfilter}</button>
        </>
    )
}