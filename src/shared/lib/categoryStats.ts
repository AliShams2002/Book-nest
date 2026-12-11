export function countBooksByCategory({
  books,
  category,
}: {
  books: { category: string }[];
  category: string;
}) {
  return books.filter((book) => book.category === category).length;
}
