type CardProps = {
    cityInfo: {
        city: string,
        country: string,
        imageUrl: string,
        visited?: boolean
    }
}

function Card({ cityInfo }: CardProps) {
    const { city, country, imageUrl, visited } = cityInfo
    return (
        <>
            <div>
                <img src={imageUrl} alt={city} width="200px" />
            </div>
            <div>
                <h2>{city}</h2>
                <h3>{country}</h3>
                {visited === true ? <h3>Já Fui!</h3> : <h3>Não Fui.</h3>}
            </div>
        </>
    );
}

export default Card;