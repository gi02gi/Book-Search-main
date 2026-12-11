const fetchBooks = async (book) => {
    const response = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(book)}&limit=10`);

    if (!response.ok) {
        throw new Error("Could not load books. Please try again.");
    }

    const data = await response.json();

    return (data.docs || []).map((cur, index) => ({
        id: cur.key || `${cur.title || "book"}-${cur.author_name?.[0] || "unknown"}-${index}`,
        title: cur.title || "Untitled book",
        year: cur.first_publish_year || "Unknown",
        author: cur.author_name?.[0] || "Unknown author",
        src: cur.cover_i
            ? `https://covers.openlibrary.org/b/id/${cur.cover_i}-L.jpg`
            : "",
    }));
}

export { fetchBooks };
