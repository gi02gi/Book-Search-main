import { useState } from "react";
import { Link } from "react-router-dom";
import BookCover from "../components/BookCover.jsx";
import { fetchBooks } from "../utils/fetchBooks.js";
import { getLocal, setLocal } from "../utils/localStorage.js";

const Home = ({ curUser, setCurUser }) => {
    const [books, setBooks] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSearch = async (e) => {
        e.preventDefault();
        const query = e.currentTarget.elements.book.value.trim();
        if (!query) return;

        setIsLoading(true);
        setError("");
        try {
            setBooks(await fetchBooks(query));
        } catch (err) {
            setBooks([]);
            setError(err.message || "Could not load books. Please try again.");
        } finally {
            setIsLoading(false);
        }
    }

    const addToFavorites = (book) => {
        const favorites = curUser.favorites || [];
        const exists = favorites.some((item) => item.title === book.title && item.author === book.author);

        if (!exists) {
            const users = getLocal("users") || [];
            const newCurUser = { ...curUser, favorites: [...favorites, { ...book, isRead: false }] };
            setLocal("users", users.map((user) => user.email === curUser.email ? newCurUser : user));
            setCurUser(newCurUser);
        }
    }

    return (
        <main className="page-shell">
            <div className="topbar">
                <div>
                    <p className="eyebrow">Book Search</p>
                    <h1>Find your next book</h1>
                </div>
                <nav className="topbar-actions" aria-label="Main navigation">
                    <Link className="button button-secondary" to="/favorites">Favorites ({(curUser.favorites || []).length})</Link>
                    <button className="button button-secondary" onClick={() => setCurUser({})}>Log out</button>
                </nav>
            </div>

            <form className="search-form" onSubmit={handleSearch}>
                <label htmlFor="book">Book title or author</label>
                <input className="input" type="text" name="book" id="book" placeholder="Search books..." required />
                <button className="button" type="submit" disabled={isLoading}>
                    {isLoading ? "Searching..." : "Search"}
                </button>
            </form>

            <div className="section-title">
                <h2>Search results</h2>
            </div>

            <div className="book-grid" aria-live="polite" aria-busy={isLoading}>
                {isLoading ? (
                    <div className="empty-state loading-state" role="status"><span className="spinner" aria-hidden="true" /> Loading books...</div>
                ) : error ? (
                    <p className="empty-state error-state" role="alert">{error}</p>
                ) : !books.length ? (
                    <p className="empty-state">Search for a title or author to see books here.</p>
                ) : books.map((book) => {
                    const isFavorite = (curUser.favorites || []).some((item) => item.title === book.title && item.author === book.author);
                    return (
                        <article className="book-card" key={book.id}>
                            <BookCover book={book} />
                            <div className="book-info">
                                <h3>{book.title}</h3>
                                <p>Year: {book.year}</p>
                                <p>Author: {book.author}</p>
                            </div>
                            <button className="button" onClick={() => addToFavorites(book)} disabled={isFavorite}>
                                {isFavorite ? "Saved to favorites" : "Add to favorites"}
                            </button>
                        </article>
                    );
                })}
            </div>
        </main>
    );
}

export default Home;
