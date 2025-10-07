import { useDispatch } from "react-redux"
import {add_TDL, ItemType_TD, StateType_TD} from "./TDLSlice"
import { AnyActionArg } from "react"


export default function CAddTD (){
    const dispatch = useDispatch()
    function addFunc_TDL(action:ItemType_TD) {dispatch(add_TDL(action))}
    
    function inputAdd(e:React.KeyboardEvent<HTMLInputElement>&React.ChangeEvent<HTMLInputElement>){
        if(e.nativeEvent.key=== "Enter"){
                let addObj:ItemType_TD={
                task:e.target.value,
                status:false,
                date:Date.now()
            }
            addFunc_TDL(addObj)
            e.target.value=""
         }
    }
        

    return(
    <>
        <input type="text" onKeyDown={inputAdd}></input>
    </>)
}