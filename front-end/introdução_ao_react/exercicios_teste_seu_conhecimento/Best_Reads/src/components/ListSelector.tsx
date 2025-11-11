type ListSelectorProps = {
    onChangeToFavorites: () => void;
    onChangeToRead: () => void;
    onChangeToReading: () => void;
    onChangeToWish: () => void;
    onChangeToBook: () => void;
}
function ListSelector({ onChangeToFavorites, onChangeToRead, onChangeToReading, onChangeToWish, onChangeToBook }: ListSelectorProps) {
    return (
        <>
            <button onClick={onChangeToFavorites}>
                <span className="icon">❤️</span>
                <span className="label">Favorites</span>
            </button>
            <button onClick={onChangeToRead}>
                <span className="icon">✅</span>
                <span className="label">Completed</span>
            </button>
            <button onClick={onChangeToReading}>
                <span className="icon">📖</span>
                <span className="label">Reading</span>
            </button>
            <button onClick={onChangeToWish}>
                <span className="icon">⭐</span>
                <span className="label">WishList</span>
            </button>
            <button onClick={onChangeToBook}>
                <span className="icon">📚</span>
                <span className="label">Book</span>
            </button>
        </>
    )
}

export default ListSelector;