import Buttons from './BookActions';

type BookProps = {
    bookInfo: {
        image: string;
        title: string;
        synopsis: string;
        author: string;
        genre: string;
        year: number;
    }
    wishClass: boolean;
    favoriteClass: boolean;
    readingClass: boolean;
    doneReadingClass: boolean;
    onNext: () => void;
    onPrevious: () => void;
    onAddToWish: () => void;
    onAddToFavorites: () => void;
    onAddToReading: () => void;
    onAddToDoneReading: () => void;
}

function Book({ bookInfo, readingClass, doneReadingClass, onNext, onPrevious, onAddToWish, onAddToFavorites, onAddToReading, onAddToDoneReading }: BookProps) {
    const { title, author, genre, year, image, synopsis } = bookInfo
    return (
        <div className='book-container'>
            <div className="book-left">
                <h2 className="book-title">{title}</h2>
                <div className="book-cover">
                    <img src={image} alt="Book Cover" />
                </div>
                <div>
                    <Buttons
                        onNext={onNext}
                        onPrevious={onPrevious}
                        onAddToWish={onAddToWish}
                        onAddToFavorites={onAddToFavorites}
                        onAddToReading={onAddToReading}
                        onAddToDoneReading={onAddToDoneReading}
                    />
                </div>
            </div>

            <div className="book-right">
                <h3 className="book-synopsis-title">Synopsis:</h3>
                <p className="book-synopsis">{synopsis}</p>
                <ul className="book-details">
                    <li><strong>Author:</strong> {author}</li>
                    <li><strong>Genre:</strong> {genre}</li>
                    <li><strong>Release:</strong> {year}</li>
                    <li><strong>Status:</strong> {readingClass ? 'Reading' : doneReadingClass ? 'Completed' : 'Not in list'} </li>
                </ul>
            </div>
        </div>
    )
}

export default Book;