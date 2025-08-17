import { useEffect, useRef, useState } from "react";


export default function Component() {
    
    const ref = useRef(0);


    useEffect(() => { // render only once
        console.log('Component Render');
    }, [])


    const handleClick = () => {
        ref.current++; 
    }


    return (

        <>
            <button onClick={handleClick}>
                Click me
            </button>
        </>


    );

}
