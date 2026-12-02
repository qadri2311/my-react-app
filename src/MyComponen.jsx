import React, { useState } from "react"

function MyComponen() {

    const [name, setName] = useState('guest')
    const [age, setAge] = useState(0)
    const [isEmployed, setIsEmployed] = useState(false)

    const updateName = () => {
        setName('test')
    }

    const incrementAge = () => {
        setAge(age + 1)
    }

    const toggleEmployee = () => {
        setIsEmployed(!isEmployed)
    }

    function handleNameChange(event) {
        setName(event.target.value)
    }

    return (<div>
        <input value={name} onChange={handleNameChange} />

        <p>Name : {name}</p>
        <button onClick={updateName}>Set Name</button>

        <p>Age : {age}</p>
        <button onClick={incrementAge}>Set Name</button>

        <p>Is Employed : {isEmployed ? "yes" : "no"}</p>
        <button onClick={toggleEmployee}>Set Name</button>
    </div>)
}

export default MyComponen