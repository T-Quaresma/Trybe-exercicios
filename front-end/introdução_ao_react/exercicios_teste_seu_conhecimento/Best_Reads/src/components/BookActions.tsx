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
        <div className="book-icons">
            <div className="book-icons-row">
                <button className="icon-btn heart" onClick={onAddToFavorites} title="AddToFavorites">❤️</button>
                <button className="icon-btn book" onClick={onAddToWish} title="AddToWish">⭐</button>
                <button className="icon-btn reading" onClick={onAddToReading} title="AddToReading">📖</button>
                <button className="icon-btn complete" onClick={onAddToDoneReading} title="AddToComplete">✅</button>
            </div>

            <div className="book-nav">
                <button className="nav-btn" onClick={onPrevious}>Previous</button>
                <button className="nav-btn" onClick={onNext}>Next</button>
            </div>
        </div>
    )
}


export default Buttons;