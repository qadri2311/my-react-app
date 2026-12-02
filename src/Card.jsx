import image from "./assets/image.webp"

function Card() {

    return (
        <div className="card">
            <img className="card-image" src={image} alt="profile picture"></img>
            <h2 className="card-title">react</h2>
            <p className="card-text">learn react</p>
        </div>
    );
}

export default Card