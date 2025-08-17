import React, {useContext, UseContext} from 'react'
import {UserContext} from './ComponantA'


export default function ComponantD() {

    const user = useContext(UserContext)

    return (
        <>
            <h1>Componant D</h1>
            <h5>{`bye : ${user}`} </h5>
        </>
    );
}