import type { BookProps } from "../types/BookTypes";

type BookListsProps = {
    list: BookProps[];
    remover: (title: string) => void;
    onSelectBook: (book: BookProps) => void
};


function BookList({ list, remover, onSelectBook }: BookListsProps) {
    return (
        <div className="list-page">
            {list.length === 0 ? (
                <p>No books added yet.</p>
            ) : (
                <ul className="book-list">
                    {list.map((book) =>
                        <li key={book.title}
                            className="book-item"
                            onClick={() => onSelectBook(book)}>
                            <div className="book-cover">
                                <img src={book.image} alt="Book Cover" />
                            </div>
                            <div className="info">
                                <p> <strong> Title: </strong> {book.title}  </p>
                                <p> <strong> Author: </strong> {book.author}  </p>
                            </div>
                            <button className="remove-btn" onClick={(e) => { e.stopPropagation(); remover(book.title); }}>X</button>
                        </li>
                    )}
                </ul>
            )}
        </div>
    )
}

export default BookList;