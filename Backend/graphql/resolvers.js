const Book = require('../models/Book');

const resolvers = {
  Query: {
    books: () => Book.find(),
    book: (_, { id }) => Book.findById(id),
  },
  Mutation: {
    addBook: (_, { title, author, publishedYear }) => {
      const book = new Book({ title, author, publishedYear });
      return book.save();
    },
    updateBook: async (_, { id, title, author, publishedYear }) => {
      return Book.findByIdAndUpdate(
        id,
        { title, author, publishedYear },
        { new: true }
      );
    },
    deleteBook: async (_, { id }) => {
      return Book.findByIdAndDelete(id);
    },
  },
};

module.exports = resolvers;
