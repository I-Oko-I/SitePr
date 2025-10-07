import React from "react"

import CChart from "./CChart"
import CStatistic from "./CStatictics"
import CFilter from "./CFilter"
import CAddTD from "./CAddTD"


export default function CMain () {
    return (
        <>
            <CFilter></CFilter>
            <CStatistic></CStatistic>
            <CAddTD></CAddTD>
            <CChart></CChart>
        </>
        // <></>
    )
}
