export type BookCategory =
  | 'Roman'
  | 'Psychology'
  | 'Historical'
  | 'Philosophy'
  | 'Children'
  | 'Scientific'
  | 'Poetry'
  | 'Biography';

export type Book = {
  id: string;
  image: string;
  title: string;
  author: string;
  publisher: string;
  pages: number;
  isbn: string;
  language: 'English' | 'Persian';
  price: number;
  originalPrice?: number;
  category: BookCategory;
  rating: number;
  reviews: number;
  stock: number;
  description: string;
  bestseller?: boolean;
};