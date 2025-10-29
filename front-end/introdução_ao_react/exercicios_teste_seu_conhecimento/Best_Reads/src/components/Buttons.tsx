type ButtonsProps = {
    onNext: () => void;
    onPrevious: () => void;
    onAddToWish: () => void;
    onAddToFavorites: () => void;
    onAddToReading: () => void;
    onAddToDoneReading: () => void;
}

function Buttons({ onNext, onPrevious, onAddToWish, onAddToFavorites, onAddToReading, onAddToDoneReading }: ButtonsProps) {
    return (
        <div>
            <button onClick={onNext}>Next Book</button>
            <button onClick={onPrevious}>Previous Book</button>
            <button onClick={onAddToWish}>Add to Wishlist</button>
            <button onClick={onAddToFavorites}>Add To Favorites</button>
            <button onClick={onAddToReading}>Add To Reading</button>
            <button onClick={onAddToDoneReading}>Add To Complete</button>
        </div>
    )
}

export default Buttons;