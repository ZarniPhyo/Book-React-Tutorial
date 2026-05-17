import "../css/BookCard.css"
import { useBookContext } from "../contexts/BookContext"

function BookCard({book}) {
    const {isFavorite, addToFavorites, removeFromFavorites} = useBookContext()
    const favorite = isFavorite(book.key)

    function onFavoriteClick(e) {
        e.preventDefault()
        if (favorite) removeFromFavorites(book.key)
        else addToFavorites(book)
    }

    return <div className="book-card">
        <div className="book-poster">
            <img src={`https://covers.openlibrary.org/b/id/${book.cover_i || book.cover_id}-M.jpg`} alt={book.title}/>
            <div className="book-overlay">
                <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={onFavoriteClick}>
                    ♥
                </button>
            </div>
        </div>
        <div className="book-info">
            <h3>{book.title}</h3>
            <p>{book.author_name
            ? book.author_name.join(", ")
            : book.authors?.map((author) => author.name).join(", ")}</p>
        </div>
    </div>
}

export default BookCard