import { Router } from "express";
import { createBook, getBooks, getBooksByAuthorId, getBooksByCategoryId } from "../controllers/book.controller.js";

const router = Router();

router.post("/", createBook);
router.get("/", getBooks);
router.get("/author/:authorId", getBooksByAuthorId);
router.get("/category/:categoryId", getBooksByCategoryId);



export default router;



