type ListSelectorProps = {
    onChangeToFavorites: () => void;
    onChangeToRead: () => void;
    onChangeToReading: () => void;
    onChangeToWish: () => void;
}
function ListSelector({ onChangeToFavorites, onChangeToRead, onChangeToReading, onChangeToWish }: ListSelectorProps) {
    return (
        <div>
            <button onClick={onChangeToFavorites}>Favorites</button>
            <button onClick={onChangeToRead}>Completed</button>
            <button onClick={onChangeToReading}>Reading</button>
            <button onClick={onChangeToWish}>WishList</button>
        </div>
    )
}

export default ListSelector;