import ComponantD from "./ComponentD";
import React, {useContext, UseContext} from 'react'
import {UserContext} from './ComponantA'

export default function ComponantC() {
    const user = useContext(UserContext)
    return (
        <>
            <div className="w-[160px] h-[160px] border-4 text-center border-amber-50">
                <h1>Componant C</h1>
                <h2>{`From Component c ${user}`}</h2>
                <ComponantD/>
            </div>
        </>
    );
}