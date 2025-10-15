type planetCardProp = {
    planetInfo: {
        name: string,
        image: string,
    };
};

function PlanetCard({ planetName, planetImage }: planetCardProp) {
    const { name } = planetName;
    const { image } = planetImage;
    return (
        <div data-testid="planet-card">
            <p data-testid='planet-name'>{name}</p>
            <img src={image} alt={`Planet ${name}`} />
        </div>
    );
};

export default PlanetCard;