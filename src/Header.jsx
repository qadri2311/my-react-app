
function Header(prop) {

    return (
        <header>
            <h1>header website</h1>
            <nav>
                <ul>
                    <li><a href="#">Home</a></li>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Services</a></li>
                    <li><a href="#">Contect</a></li>
                </ul>
            </nav>
            <div>
                {prop.children}
            </div>
            <hr />
        </header>
    );
}

export default Header