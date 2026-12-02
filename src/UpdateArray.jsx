import { useState } from "react"

function UpdateArray() {

    const [food, setfood] = useState(["Apple", "Orange", "banana"])

    function handleAddFood() {

        const newFood = document.getElementById("foodInput").value
        document.getElementById("foodInput").value = ""

        setfood(f => ([...f, newFood]))
    }

    function handleRemoveFood(index) {

        setfood(food.filter((_, i) => i !== index))
    }

    return (<div>
        <h2>list of food</h2>
        <ul>
            {food.map((food, index) =>
                <li key={index} onClick={() => handleRemoveFood(index)}>
                    {food}
                </li>
            )}
        </ul>

        <input type="text" id="foodInput" placeholder="Enter food name" />
        <button onClick={handleAddFood}>add food</button>
    </div>)
}

export default UpdateArray