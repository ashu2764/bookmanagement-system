import Book from "../models/book.model.js";
import Author from "../models/author.model.js";
import Category from "../models/category.model.js";

export async function createBook(req, res, next) {
  try {
    const { name, description = "", authorId, categoryId } = req.body;

    if (!name || !authorId || !categoryId) {
      return res.status(400).json({ message: "name, authorId and categoryId are required" });
    }

    const [author, category] = await Promise.all([
      Author.findById(authorId),
      Category.findById(categoryId),
    ]);

    if (!author) {
      return res.status(400).json({ message: "Invalid authorId" });
    }
    if (!category) {
      return res.status(400).json({ message: "Invalid categoryId" });
    }

  const created = await Book.create({ name, description, authorId, categoryId });
  await created.populate("authorId", "name");
  await created.populate("categoryId", "name");

    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
}

export async function getBooks(req, res, next) {
  try {
    const books = await Book.find()
      .populate("authorId", "name description")
      .populate("categoryId", "name description")
      .sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    next(err);
  }
}

export async function getBooksByAuthorId(req, res, next) {
  try {
    const { authorId } = req.params;
    const books = await Book.find({ authorId })
      .populate("authorId", "name")
      .populate("categoryId", "name")
      .sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    next(err);
  }
}

export async function getBooksByCategoryId(req, res, next) {
  try {
    const { categoryId } = req.params;
    const books = await Book.find({ categoryId })
      .populate("authorId", "name")
      .populate("categoryId", "name")
      .sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    next(err);
  }
}







