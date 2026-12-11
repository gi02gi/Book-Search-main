import { useState } from "react";
import { Link } from "react-router-dom";
import BookCover from "../components/BookCover.jsx";
import { changeAllUsers } from "../utils/localStorage.js";

const Favorites = ({ curUser, setCurUser }) => {
    const [filter, setFilter] = useState("all");
    const favorites = curUser.favorites || [];

    const updateFavorites = (nextFavorites) => changeAllUsers(nextFavorites, curUser, setCurUser);

    const handleDelete = (indexToDelete) => {
        updateFavorites(favorites.filter((_, index) => index !== indexToDelete));
    }

    const handleRead = (indexToUpdate) => {
        updateFavorites(favorites.map((book, index) => index === indexToUpdate ? { ...book, isRead: !book.isRead } : book));
    }

    const visibleFavorites = favorites
        .map((book, index) => ({ book, index }))
        .filter(({ book }) => filter === "all" || (filter === "read" ? book.isRead : !book.isRead));

    return (
        <main className="page-shell">
            <div className="topbar">
                <div>
                    <p className="eyebrow">Your reading list</p>
                    <h1>Favorites</h1>
                </div>
                <nav className="topbar-actions" aria-label="Main navigation">
                    <Link className="button button-secondary" to="/">Search books</Link>
                    <button className="button button-secondary" onClick={() => setCurUser({})}>Log out</button>
                </nav>
            </div>

            <div className="filter-bar" role="group" aria-label="Filter favorites">
                {[{ value: "all", label: "All books" }, { value: "read", label: "Read" }, { value: "unread", label: "Unread" }].map((option) => (
                    <button
                        key={option.value}
                        className={`filter-button${filter === option.value ? " is-active" : ""}`}
                        type="button"
                        aria-pressed={filter === option.value}
                        onClick={() => setFilter(option.value)}
                    >
                        {option.label}
                    </button>
                ))}
            </div>

            <div className="book-grid">
                {!favorites.length ? (
                    <p className="empty-state">Your list is empty. <Link to="/">Search for books</Link> to add your first favorite.</p>
                ) : !visibleFavorites.length ? (
                    <p className="empty-state">There are no books in this filter.</p>
                ) : visibleFavorites.map(({ book, index }) => (
                    <article className="book-card" key={book.id || `${book.title}-${book.author}-${index}`}>
                        <BookCover book={book} />
                        <div className="book-info">
                            <h2>{book.title}</h2>
                            <p>Year: {book.year}</p>
                            <p>Author: {book.author}</p>
                        </div>
                        <div className="card-actions">
                            <label className="read-toggle">
                                <input type="checkbox" checked={Boolean(book.isRead)} onChange={() => handleRead(index)} />
                                {book.isRead ? "Read" : "Mark as read"}
                            </label>
                            <button className="button button-danger" onClick={() => handleDelete(index)}>Remove</button>
                        </div>
                    </article>
                ))}
            </div>
        </main>
    );
}

export default Favorites;
