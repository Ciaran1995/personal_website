import ExternalLink from "../ui/ExternalLink";
import type { Book } from "../../types";
import styles from "./Bookshelf.module.css";

type BookshelfProps = {
    books: Book[];
};

const Bookshelf = ({ books }: BookshelfProps) => (
    <ul className={styles.shelf}>
        {books.map(book => (
            <li key={`${book.title}-${book.author}`} className={styles.book}>
                <p className={styles.heading}>
                    <cite className={styles.title}>
                        {book.url ? <ExternalLink href={book.url}>{book.title}</ExternalLink> : book.title}
                    </cite>
                    <span className={styles.author}>{book.author}</span>
                </p>
                <p className={styles.note}>{book.note}</p>
            </li>
        ))}
    </ul>
);

export default Bookshelf;
