import { useState } from "react";

const BookCover = ({ book }) => {
    const [hasError, setHasError] = useState(false);
    const fallbackSrc = "/book-cover-placeholder.svg";

    return (
        <img
            className="book-cover"
            src={book.src && !hasError ? book.src : fallbackSrc}
            alt={book.src && !hasError ? `Cover of ${book.title}` : `Cover unavailable for ${book.title}`}
            loading="lazy"
            onError={() => setHasError(true)}
        />
    );
}

export default BookCover;
