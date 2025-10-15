import Title from "./Title"
import planets from "../data/planets"
import PlanetCard from "./PlanetCard";

function SolarSystem() {
    return (
        <div data-testid="solar-system">
            <Title headline="planetas" />
            {planets.map((planets) => (
                <PlanetCard key={planets.id} planetInfo={planets} />
            ))}
        </div>
    )
}

export default SolarSystem;