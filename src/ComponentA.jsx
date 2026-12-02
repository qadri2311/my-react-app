import { createContext, useState } from "react"
import ComponentB from "./ComponentB"

export const UserContext = createContext()

function ComponentA() {

    const [user, setUser] = useState("test")

    return (
        <div className="component-a">
            < h1 > ComponenA</h1 >
            <h2> {`ping ${user}`}</h2>
            <UserContext.Provider value={user}>
                < ComponentB />
            </UserContext.Provider>
        </div>
    )
}

export default ComponentA