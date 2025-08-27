import Author from "../models/author.model.js";

export async function createAuthor(req, res, next) {
  try {
    const author = await Author.create(req.body);
    res.status(201).json(author);
  } catch (err) {
    next(err);
  }
}

export async function getAuthors(req, res, next) {
  try {
    const authors = await Author.find().sort({ createdAt: -1 });
    res.json(authors);
  } catch (err) {
    next(err);
  }
}

export async function getAuthorById(req, res, next) {
  try {
    const author = await Author.findById(req.params.id);
    if (!author) return res.status(404).json({ message: "Author not found" });
    res.json(author);
  } catch (err) {
    next(err);
  }
}







