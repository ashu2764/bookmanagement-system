import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: "Author", required: true },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
  },
  { timestamps: true }
);

const Book = mongoose.model("Book", bookSchema);

export default Book;



