import React from "react"
import { useDispatch, useSelector } from "react-redux"
import {add_TDL, delete_TDL, changeStatus_TDL, ItemType_TD, StateType_TD} from "./TDLSlice"

export default function CChart () {

    const selectorAllData_TD : ItemType_TD[] = useSelector((state:{Slice_TDL:StateType_TD}) => state.Slice_TDL.data)
    const selectorFilterType : StateType_TD["filter"]= useSelector((state:{Slice_TDL:StateType_TD}) => state.Slice_TDL.filter)


    const dispatch = useDispatch()
    function addFunc_TDL (action:ItemType_TD) {dispatch(add_TDL(action))}
    function deleteFunc_TDL (id:number) {dispatch(delete_TDL(id))}
    function changeStatusFunc_TDL (id:number) {dispatch(changeStatus_TDL(id))}

    function Item_TD ({data,id}:{data:ItemType_TD,id:number}) {

        let deleteBut=()=>{deleteFunc_TDL(id)}
        let changeStBut=()=>{changeStatusFunc_TDL(id)}
        let task:string = data.task

        let styleMode = ():object=>{
            switch(data.status){
                case true: 
                    return { textDecoration: 'line-through'}
                case false:
                    return { textDecoration: "none"}
            }
        }

        return (
            <>
            <button onClick={changeStBut} style={styleMode()}>{task}</button>
            <button onClick={deleteBut}>X</button>
            </>
        )
    }

function MapChart({array}: {array: ItemType_TD[]}) {
    return (
        <>
            {array.map((val, id) => (
                <Item_TD data={val} id={id} key={id} />
            ))}
        </>
    )
}

    return (
        <>
            <MapChart array={selectorAllData_TD}></MapChart>
        </>
    )
}
