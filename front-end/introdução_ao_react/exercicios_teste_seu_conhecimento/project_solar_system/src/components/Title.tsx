type headlineProps = {
    headline: string;
}

function Title({ headline }: headlineProps) {
    return (
        <h2>{headline}</h2>
    )
}

export default Title;
