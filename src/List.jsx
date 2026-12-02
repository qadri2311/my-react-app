
function List(props) {

    const category = props.categories
    const items = props.items

    // fruits.sort((a, b) => a.name.localeCompare(b.name)) //sort by name
    // fruits.sort((a, b) => a.calories - b.calories)  //sort by calories

    // const lowCalFruits = fruits.filter(fruit => fruit.calories > 100) //filter

    const listItem = items.map(item => <li key={item.name}>
        {item.name} : &nbsp;
        <b>{item.calories}</b></li>)

    return (<>
        <h2>{category}</h2>
        <ul>{listItem}</ul>
    </>)
}

export default List