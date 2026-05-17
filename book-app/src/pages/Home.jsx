import BookCard from "../components/BookCard";
import { useState, useEffect } from "react";
import { searchBooks, getTrendingBooks } from "../services/api";
import "../css/Home.css";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTrendingBooks = async () => {
      try {
        const trendingBooks = await getTrendingBooks();
        setBooks(trendingBooks);
      } catch (err) {
        console.log(err);
        setError("Failed to load books...");
      } finally {
        setLoading(false);
      }
    };

    loadTrendingBooks();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return
    if (loading) return

    setLoading(true)
    try {
        const searchResults = await searchBooks(searchQuery)
        setBooks(searchResults)
        setError(null)
    } catch (err) {
        console.log(err)
        setError("Failed to search books...")
    } finally {
        setLoading(false)
    }
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for books..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

        {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="books-grid">
          {books.map((book) => (
            <BookCard book={book} key={book.title} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
