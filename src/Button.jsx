
function Button() {

    const handleClick = () => console.log('test')

    const handleClick2 = (name) => console.log(`test ${name}`)

    return (
        <button onClick={() => handleClick2('bro')} className="button">Click me</button>
    );
}

export default Button