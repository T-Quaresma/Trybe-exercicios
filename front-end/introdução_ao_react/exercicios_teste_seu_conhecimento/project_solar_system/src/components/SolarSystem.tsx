import Title from "./Title"
import planets from "../data/planets";
import PlanetCard from "./PlanetCard";

function SolarSystem() {
    return (
        <div data-testid="solar-system">
            <Title headline="planetas" />
            {planets.map((planet) => (
                <PlanetCard key={planet.name} planetName={{ name: planet.name }} planetImage={{ image: planet.image }} />
            ))}
        </div>
    )
}

export default SolarSystem; 