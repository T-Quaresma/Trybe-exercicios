type BookProps = {
    bookInfo: {
        title: string;
        author: string;
        genre: string;
        year: number;
    }
    wishClass: boolean;
    favoriteClass: boolean;
    readingClass: boolean;
    doneReadingClass: boolean;
}

function Book({ bookInfo, wishClass, favoriteClass, readingClass, doneReadingClass }: BookProps) {
    const { title, author, genre, year } = bookInfo
    return (
        <div
            className={`
         ${wishClass ? "wish" : ""}
         ${favoriteClass ? "favorite" : ""}
         ${readingClass ? "reading" : ""}
         ${doneReadingClass ? "read" : ""}
         `}
        >
            <h2>{title}</h2>
            <ul>
                <li>{`Author - ${author}`}</li>
                <li>{`Genre - ${genre}`}</li>
                <li>{`Release Date - ${year}`}</li>
            </ul>
        </div>
    )
}

export default Book;