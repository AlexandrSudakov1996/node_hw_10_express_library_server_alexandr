import {BookService} from "./BookService.ts";
import {Book, BookStatus, PickRecord} from "../model/book.ts";
import {HttpError} from "../errorHandler/HttpError.ts";


class BookServiceImplEmbedded implements BookService {

    private books: Book[] = [];

    addBook(book: Book): Promise<void> {
        if (this.books.find(item => item.id === book.id))
            throw new HttpError(409, `Book with id: ${book.id} already exists`);
        this.books.push(book);

        return Promise.resolve(undefined);
    }

    getAllBooks(): Promise<Book[]> {
        return Promise.resolve([...this.books]);
    }

    getBookByAuthor(author: string): Promise<Book[]> {
        const booksByAuthor = this.books.filter(b => b.author === author);
        if (booksByAuthor.length === 0) {
            throw new HttpError(404, `No books found by author "${author}"`);
        }
        return Promise.resolve(booksByAuthor);
    }

    async pickBook(id: string, readerName: string, readerId: number): Promise<void> {
        const book = this.books.find(b => b.id === id);

        if (!book) {
            throw new HttpError(404, `Book with id "${id}" not found`);
        }

        if (book.status !== BookStatus.IN_STOCK) {
            throw new HttpError(409, `Book "${book.title}" is not available`);
        }

        const pickRecord: PickRecord = {
            readerId,
            readerName,
            pickDate: new Date().toISOString(),
            returnDate: null
        };

        book.pickList.push(pickRecord);
        book.status = BookStatus.ON_HAND;
    }


    async removeBook(id: string): Promise<Book> {
        const book = this.books.find(b => b.id === id);

        if (!book) {
            throw new HttpError(404, `Book with id "${id}" not found`);
        }

        book.status = BookStatus.REMOVED;
        return book;
    }


    async returnBook(id: string): Promise<void> {
        const book = this.books.find(b => b.id === id);
        if (!book) throw new HttpError(404, `Book with id "${id}" not found`);

        const activePick = book.pickList.find(p => p.returnDate === null);

        if (!activePick) throw new HttpError(400, `Book "${book.title}" is not currently picked`);

        activePick.returnDate = new Date().toISOString();
        book.status = BookStatus.IN_STOCK;
    }

}

export const bookServiceEmbedded = new BookServiceImplEmbedded();