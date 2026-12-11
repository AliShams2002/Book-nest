import BookCard from './BookCard';

type BookGridProps = {
  data: {
    id: string;
    title: string;
    author: string;
    category: string;
    rating: number;
    reviews: number;
    price: number;
    originalPrice?: number;
  }[];
};

const BookGrid = ({ data }: BookGridProps) => {

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
      {data.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
};

export default BookGrid;
