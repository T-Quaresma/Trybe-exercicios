import ListSelector from "./ListSelector";

type ListSelectorProps = {
    onChangeToFavorites: () => void;
    onChangeToRead: () => void;
    onChangeToReading: () => void;
    onChangeToWish: () => void;
    onChangeToBook: () => void;
    title: string;
}

function Header({ onChangeToFavorites, onChangeToRead, onChangeToReading, onChangeToWish, onChangeToBook, title }: ListSelectorProps) {
    return (
        <header className="header">
            <div className="header-row">
                <h1 className="brand">Best Reads</h1>
                <nav className="list-selector">
                    <ListSelector
                        onChangeToFavorites={onChangeToFavorites}
                        onChangeToRead={onChangeToRead}
                        onChangeToReading={onChangeToReading}
                        onChangeToWish={onChangeToWish}
                        onChangeToBook={onChangeToBook}
                    />
                </nav>
            </div>
            <div className="page-title">{title}</div>
        </header>
    );
}




export default Header;


