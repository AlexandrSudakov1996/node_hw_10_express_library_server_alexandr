import express from "express";
import {bookController} from "../controllers/BookController.ts";

export const bookRouter = express.Router();

// bookRouter.get("/", bookController.getAllBooks);
// bookRouter.post("/", bookController.addBook);


// исправление, оборачиваем в стрелочную функцию чтобы не терялся this.
//и в контродллере добавляем для next тип nextfunction


bookRouter.get("/", (req, res, next) => {
    bookController.getAllBooks(req, res, next);
});


bookRouter.get("/author", (req, res, next) => {
    const author = req.query.author as string;
    bookController.getBookByAuthor(author, req, res, next);
});



bookRouter.post("/", (req, res, next) => {
    bookController.addBook(req, res, next);
});


bookRouter.delete("/", (req, res, next) => {
    bookController.removeBook(req, res, next);
});


bookRouter.post("/pick", (req, res, next) => {
    bookController.pickBook(req, res, next);
});


bookRouter.post("/return", (req, res, next) => {
    bookController.returnBook(req, res, next);
});
