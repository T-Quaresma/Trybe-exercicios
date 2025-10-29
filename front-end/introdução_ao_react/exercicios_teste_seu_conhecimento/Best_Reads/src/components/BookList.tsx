import type { BookProps } from "../types/BookTypes";

type BookListsProps = {
    title: string;
    books: BookProps[];
};


function BookList({ title, books }: BookListsProps) {
    return (
        <div>
            <h2>{title}</h2>
            {books.length === 0 ? (
                <p>No books added yet.</p>
            ) : (
                <ul>
                    {books.map((book) =>
                        <li key={book.title}>
                            <strong>{book.title}</strong> - {book.author}
                        </li>
                    )}
                </ul>
            )}
        </div>
    )
}

export default BookList;