type ToolButtonsProps = {
    onPrevious: () => void;
    onNext: () => void;
}

function ToolButtons({ onPrevious, onNext }: ToolButtonsProps) {
    return (
        <div>
            <button onClick={onPrevious}>Anterior</button>
            <button onClick={onNext}>Próximo</button>
        </div>
    )
}

export default ToolButtons;