import { useContext } from "react"
import { UserContext } from "./ComponentA"

function ComponentD() {

    const user = useContext(UserContext)
    return (
        <div className="component-a">
            <h1>ComponenD</h1>
            <h2>pong {user}</h2>
        </div>
    )
}

export default ComponentD