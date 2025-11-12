import {BookService} from "../service/BookService.ts";
import {bookServiceEmbedded} from "../service/BookServiceImplEmbedded.ts";
import {NextFunction, Request, Response} from "express";
import {Book, BookDto} from "../model/book.ts";
import {convertBookDtoToBook} from "../utils/tools.ts";
import {bookSchema} from "../joiSchemas/bookSchema.ts";
import {HttpError} from "../errorHandler/HttpError.ts";

export class BookController {
    private service: BookService = bookServiceEmbedded;


    async addBook(req: Request, res: Response, next: NextFunction) {
        const {error} = bookSchema.validate(req.body);
        if (error) throw new HttpError(400, error.message);
        const dto = req.body as BookDto;
        const book: Book = convertBookDtoToBook(dto);
        const result = await this.service.addBook(book);
        res.status(201).json(result);
    }

    async getAllBooks(req: Request, res: Response, next: NextFunction) {
        const result = await this.service.getAllBooks();
        res.json(result);
    }

    async getBookByAuthor(author: string, req: Request, res: Response, next: NextFunction) {
        const books = await this.service.getBookByAuthor(author);
        res.json(books);
    }


    async removeBook(req: Request, res: Response, next: NextFunction) {
        const id = req.query.id as string;
        const result = await this.service.removeBook(id);
        res.json(result);
    }


    async pickBook(req: Request, res: Response, next: NextFunction) {
        const id = req.query.id as string;
        const {error} = bookSchema.validate(req.body);
        if (error) throw new HttpError(400, error.message);
        const {readerName, readerId} = req.body;
        await this.service.pickBook(id, readerName, readerId);
        res.status(200).send();
    }


    async returnBook(req: Request, res: Response, next: NextFunction) {
        const id = req.query.id as string;
        await this.service.returnBook(id);
        res.status(200).send();
    }


}


export const bookController = new BookController();