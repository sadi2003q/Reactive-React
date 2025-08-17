import { createContext, useState } from "react";
import ComponantB from "./ComponentB";

export const UserContext = createContext()



export default function ComponantA() {

    const [user, setUser] = useState("Sadi")


    return (
        <>
            <div className="w-[200px] h-[200px] border-4 text-center border-amber-50">
                <h1>Componant A</h1>
                <h5>Hello : {user}</h5>
                <UserContext.Provider value={user}>
                    <ComponantB />
                </UserContext.Provider>
            </div>
            
        </>
    );
}