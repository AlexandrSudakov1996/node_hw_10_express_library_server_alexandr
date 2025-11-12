import Joi from "joi"
import {BookGenres} from "../model/book.ts";


export const bookSchema = Joi.object({
    title: Joi.string().min(1).required(),
    author: Joi.string().min(1).required(),
    genre: Joi.string()
        .valid(...Object.values(BookGenres))
        .required(),
    year: Joi.number().integer().min(0).required(),
    quantity: Joi.number().integer().min(1).optional()
});
