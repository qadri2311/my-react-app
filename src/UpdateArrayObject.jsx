import { useState } from "react"

function UpdateArrayObject() {

    const [cars, setCars] = useState([])
    const [carYear, setCarYear] = useState(new Date().getFullYear())
    const [carMake, setCarMake] = useState("")
    const [carModel, setCarModel] = useState("")

    function handleAddCar() {
        const newCar = { year: carYear, make: carMake, model: carModel }
        setCars(c => [...c, newCar])

        setCarYear(new Date().getFullYear())
        setCarMake("")
        setCarModel("")
    }

    function handleRemoveCar(index) {
        setCars(c => c.filter((_, i) => i !== index))
    }

    function handleYearChange(event) {
        setCarYear(event.target.value)
    }

    function handleMakeChange(event) {
        setCarMake(event.target.value)
    }

    function handleModelChange(event) {
        setCarModel(event.target.value)
    }

    return (<div>
        <h2>list of car object</h2>
        <ul>
            {cars.map((car, index) =>
                <li key={index} onClick={() => handleRemoveCar(index)}>
                    {car.year}<br />{car.make}<br />{car.model}
                </li>
            )}
        </ul>

        <input type="number" value={carYear} onChange={handleYearChange} /> <br />
        <input type="text" value={carMake} onChange={handleMakeChange} placeholder="Enter Car Make" /> <br />
        <input type="yexy" value={carModel} onChange={handleModelChange} placeholder="Enter Car Model" /> <br />
        <button onClick={handleAddCar}>add car</button>
    </div>)
}

export default UpdateArrayObject