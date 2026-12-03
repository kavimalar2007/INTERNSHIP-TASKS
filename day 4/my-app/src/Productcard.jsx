import './Productcard.css';


function Productcard({ name, age, image }) {
    return (

        <>
            <div className="div"></div>

            <div className="hi">
                this is from productcard
            </div>
            <h1>{name}</h1>
            <p>age:{age}</p>
            <img src={image} width="200" height="200" alt={name} />
        </>
    )
}

export default Productcard  