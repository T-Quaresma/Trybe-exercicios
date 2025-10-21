type ToolButtonsProps = {
    onPrevious: () => void;
    onNext: () => void;
    onImageClick: () => void;
}

function ToolButtons({ onPrevious, onNext, onImageClick }: ToolButtonsProps) {
    return (
        <div>
            <button onClick={onPrevious}>Anterior</button>
            <button onClick={onNext}>Próximo</button>
            <button onClick={onImageClick}>Mostrar/Esconder Imagem</button>
        </div>
    )
}

export default ToolButtons;