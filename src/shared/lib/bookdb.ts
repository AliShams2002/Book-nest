import { countBooksByCategory } from './categoryStats';
import type { Book } from './types';

export const books: Book[] = [
  {
    id: '001',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600',
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    publisher: 'HarperOne',
    pages: 208,
    isbn: '9780061122415',
    language: 'English',
    price: 12.99,
    originalPrice: 16.99,
    category: 'Roman',
    rating: 4.8,
    reviews: 2450,
    stock: 35,
    description:
      'A young shepherd travels across the desert in search of treasure and discovers the importance of following his dreams.',
    bestseller: true,
  },
  {
    id: '002',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600',
    title: 'Atomic Habits',
    author: 'James Clear',
    publisher: 'Avery',
    pages: 320,
    isbn: '9780735211292',
    language: 'English',
    price: 18.5,
    originalPrice: 24.99,
    category: 'Psychology',
    rating: 4.9,
    reviews: 5200,
    stock: 42,
    description:
      'An easy and practical guide to building good habits, breaking bad ones, and making small changes that lead to remarkable results.',
  },
  {
    id: '003',
    image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=600',
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    publisher: 'Harper',
    pages: 498,
    isbn: '9780062316097',
    language: 'English',
    price: 16.99,
    originalPrice: 21.99,
    category: 'Historical',
    rating: 4.7,
    reviews: 3800,
    stock: 28,
    description:
      'A fascinating exploration of the history of humankind, from the earliest humans to the modern technological age.',
    bestseller: true,
  },
  {
    id: '004',
    image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600',
    title: 'Meditations',
    author: 'Marcus Aurelius',
    publisher: 'Modern Library',
    pages: 256,
    isbn: '9780812968255',
    language: 'English',
    price: 10.99,
    category: 'Philosophy',
    rating: 4.8,
    reviews: 1900,
    stock: 19,
    description:
      'A collection of personal reflections on wisdom, self-discipline, resilience, and the principles of Stoic philosophy.',
    bestseller: true,
  },
  {
    id: '005',
    image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=600',
    title: 'The Little Prince',
    author: 'Antoine de Saint-Exupery',
    publisher: 'Reynal & Hitchcock',
    pages: 96,
    isbn: '9780156012195',
    language: 'English',
    price: 9.99,
    originalPrice: 12.99,
    category: 'Children',
    rating: 4.9,
    reviews: 4100,
    stock: 55,
    description:
      'A poetic and imaginative story about a young prince who travels between planets and learns valuable lessons about love and friendship.',
  },
  {
    id: '006',
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600',
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    publisher: 'Bantam',
    pages: 212,
    isbn: '9780553380163',
    language: 'English',
    price: 14.99,
    category: 'Scientific',
    rating: 4.6,
    reviews: 1750,
    stock: 23,
    description:
      'A remarkable introduction to cosmology, exploring black holes, the Big Bang, time, and the fundamental nature of the universe.',
    bestseller: true,
  },
  {
    id: '007',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600',
    title: 'The Sun and Her Flowers',
    author: 'Rupi Kaur',
    publisher: 'Andrews McMeel Publishing',
    pages: 256,
    isbn: '9781449486792',
    language: 'English',
    price: 13.99,
    originalPrice: 17.99,
    category: 'Poetry',
    rating: 4.5,
    reviews: 2100,
    stock: 31,
    description:
      'A collection of poetry divided into five stages of growth, exploring love, loss, healing, self-discovery, and personal transformation.',
    bestseller: true,
  },
  {
    id: '008',
    image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=600',
    title: 'Steve Jobs',
    author: 'Walter Isaacson',
    publisher: 'Simon & Schuster',
    pages: 656,
    isbn: '9781451648539',
    language: 'English',
    price: 19.99,
    category: 'Biography',
    rating: 4.7,
    reviews: 3200,
    stock: 17,
    description:
      'An in-depth biography of Steve Jobs, exploring his creativity, leadership, personal life, and revolutionary impact on technology.',
  },
  {
    id: '009',
    image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=600',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    publisher: 'Penguin Classics',
    pages: 432,
    isbn: '9780141439518',
    language: 'English',
    price: 11.99,
    originalPrice: 14.99,
    category: 'Roman',
    rating: 4.8,
    reviews: 2800,
    stock: 26,
    description:
      'A classic novel about love, social expectations, family relationships, and the misunderstandings between Elizabeth Bennet and Mr. Darcy.',
    bestseller: true,
  },
  {
    id: '010',
    image: 'https://images.unsplash.com/photo-1511108690759-009324a90311?w=600',
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    publisher: 'Farrar, Straus and Giroux',
    pages: 499,
    isbn: '9780374533557',
    language: 'English',
    price: 17.99,
    category: 'Psychology',
    rating: 4.6,
    reviews: 2600,
    stock: 21,
    description:
      'A groundbreaking exploration of the two systems that drive human thought and influence our decisions and judgments.',
    bestseller: true,
  },
  {
    id: '011',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600',
    title: 'The Book Thief',
    author: 'Markus Zusak',
    publisher: 'Knopf Books',
    pages: 584,
    isbn: '9780375842207',
    language: 'English',
    price: 15.99,
    category: 'Historical',
    rating: 4.8,
    reviews: 3400,
    stock: 14,
    description:
      'Set in Nazi Germany, this emotional story follows a young girl who discovers the power of words and books during wartime.',
    bestseller: true,
  },
  {
    id: '012',
    image: 'https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?w=600',
    title: 'The Republic',
    author: 'Plato',
    publisher: 'Penguin Classics',
    pages: 416,
    isbn: '9780140455113',
    language: 'English',
    price: 13.5,
    category: 'Philosophy',
    rating: 4.5,
    reviews: 980,
    stock: 12,
    description:
      'A foundational philosophical work examining justice, political systems, education, morality, and the ideal structure of society.',
  },
  {
    id: '013',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600',
    title: 'Harry Potter and the Sorcerer’s Stone',
    author: 'J.K. Rowling',
    publisher: 'Scholastic',
    pages: 320,
    isbn: '9780590353427',
    language: 'English',
    price: 14.99,
    originalPrice: 18.99,
    category: 'Children',
    rating: 4.9,
    reviews: 6100,
    stock: 48,
    description:
      'A young boy discovers that he is a wizard and begins an extraordinary adventure at Hogwarts School of Witchcraft and Wizardry.',
  },
  {
    id: '014',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600',
    title: 'The Selfish Gene',
    author: 'Richard Dawkins',
    publisher: 'Oxford University Press',
    pages: 360,
    isbn: '9780198788607',
    language: 'English',
    price: 16.5,
    category: 'Scientific',
    rating: 4.6,
    reviews: 1450,
    stock: 16,
    description:
      'An influential scientific book explaining evolution from the perspective of genes and exploring the mechanisms of natural selection.',
  },
  {
    id: '015',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600',
    title: 'Milk and Honey',
    author: 'Rupi Kaur',
    publisher: 'Andrews McMeel Publishing',
    pages: 208,
    isbn: '9781449474256',
    language: 'English',
    price: 12.99,
    category: 'Poetry',
    rating: 4.4,
    reviews: 2900,
    stock: 37,
    description:
      'A collection of poetry and illustrations exploring survival, love, heartbreak, trauma, and healing.',
  },
  {
    id: '016',
    image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=600',
    title: 'Long Walk to Freedom',
    author: 'Nelson Mandela',
    publisher: 'Little, Brown and Company',
    pages: 656,
    isbn: '9780316548182',
    language: 'English',
    price: 20.99,
    originalPrice: 25.99,
    category: 'Biography',
    rating: 4.8,
    reviews: 1800,
    stock: 11,
    description:
      'Nelson Mandela shares his remarkable life story, from his childhood to his struggle against apartheid and his journey to freedom.',
  },
  {
    id: '017',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600',
    title: '1984',
    author: 'George Orwell',
    publisher: 'Signet Classics',
    pages: 328,
    isbn: '9780451524935',
    language: 'English',
    price: 10.99,
    originalPrice: 13.99,
    category: 'Roman',
    rating: 4.9,
    reviews: 4700,
    stock: 39,
    description:
      'A dystopian novel depicting a totalitarian society where surveillance, propaganda, and manipulation control every aspect of human life.',
  },
  {
    id: '018',
    image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=600',
    title: 'Man’s Search for Meaning',
    author: 'Viktor E. Frankl',
    publisher: 'Beacon Press',
    pages: 184,
    isbn: '9780807014271',
    language: 'English',
    price: 13.99,
    category: 'Psychology',
    rating: 4.9,
    reviews: 3600,
    stock: 29,
    description:
      'A powerful reflection on finding purpose and meaning in life, based on the author’s experiences in Nazi concentration camps.',
    bestseller: true,
  },
  {
    id: '019',
    image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=600',
    title: 'The Art of War',
    author: 'Sun Tzu',
    publisher: 'Oxford University Press',
    pages: 273,
    isbn: '9780195014761',
    language: 'English',
    price: 9.99,
    category: 'Philosophy',
    rating: 4.7,
    reviews: 1250,
    stock: 44,
    description:
      'An ancient Chinese military treatise offering strategic insights into leadership, planning, competition, and conflict resolution.',
    bestseller: true,
  },
  {
    id: '020',
    image: 'https://images.unsplash.com/photo-1511108690759-009324a90311?w=600',
    title: 'The Diary of a Young Girl',
    author: 'Anne Frank',
    publisher: 'Bantam',
    pages: 352,
    isbn: '9780553296983',
    language: 'English',
    price: 11.5,
    originalPrice: 15.99,
    category: 'Biography',
    rating: 4.8,
    reviews: 3100,
    stock: 20,
    description:
      'The moving diary of Anne Frank, documenting her thoughts, fears, hopes, and daily life while hiding during World War II.',
    bestseller: true,
  },
];

// Mock categories derived from books.
export const categories = [
  {
    name: 'Roman',
    icon: '📚',
    count: countBooksByCategory({ books, category: 'Roman' }),
    color: 'from-emerald-500 to-teal-500',
  },
  {
    name: 'Psychology',
    icon: '🧠',
    count: countBooksByCategory({ books, category: 'Psychology' }),
    color: 'from-teal-500 to-cyan-500',
  },
  {
    name: 'Historical',
    icon: '🏛️',
    count: countBooksByCategory({ books, category: 'Historical' }),
    color: 'from-amber-500 to-orange-500',
  },
  {
    name: 'Philosophy',
    icon: '💭',
    count: countBooksByCategory({ books, category: 'Philosophy' }),
    color: 'from-violet-500 to-purple-500',
  },
  {
    name: 'Children',
    icon: '🧸',
    count: countBooksByCategory({ books, category: 'Children' }),
    color: 'from-pink-500 to-rose-500',
  },
  {
    name: 'Scientific',
    icon: '🔬',
    count: countBooksByCategory({ books, category: 'Scientific' }),
    color: 'from-blue-500 to-indigo-500',
  },
  {
    name: 'Poetry',
    icon: '✒️',
    count: countBooksByCategory({ books, category: 'Poetry' }),
    color: 'from-fuchsia-500 to-pink-500',
  },
  {
    name: 'Biography',
    icon: '👤',
    count: countBooksByCategory({ books, category: 'Biography' }),
    color: 'from-lime-500 to-green-500',
  },
] as const;

export const users = [
  {
    id: '1',
    name: 'Admin',
    email: 'admin@booknest.com',
    passwordHash: '$2a$10$rQ8Y9L...',
    role: 'admin' as const,
  },
  {
    id: '2',
    name: 'Test User',
    email: 'user@booknest.com',
    passwordHash: '$2a$10$rQ8Y9L...',
    role: 'user' as const,
  },
];

// Helper functions for filtering and sorting books.
export function getBooks({
  category,
  minPrice,
  maxPrice,
  search,
  sort,
  inStock,
  onSale,
  page = 1,
  limit = 8,
}: {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  sort?: 'newest' | 'cheapest' | 'expensive' | 'popular' | 'rating';
  inStock?: boolean;
  onSale?: boolean;
  page?: number;
  limit?: number;
} = {}) {
  let filtered = [...books];

  if (category) filtered = filtered.filter((b) => b.category === category);
  if (minPrice !== undefined)
    filtered = filtered.filter((b) => b.price >= minPrice);
  if (maxPrice !== undefined)
    filtered = filtered.filter((b) => b.price <= maxPrice);
  if (inStock) filtered = filtered.filter((b) => b.stock > 0);
  if (onSale) filtered = filtered.filter((b) => !!b.originalPrice);
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.publisher.toLowerCase().includes(q)
    );
  }

  switch (sort) {
    case 'cheapest':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'expensive':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'popular':
      filtered.sort((a, b) => b.reviews - a.reviews);
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
    default:
      filtered.sort((a, b) => Number(b.id) - Number(a.id));
  }

  const total = filtered.length;
  const start = (page - 1) * limit;
  const items = filtered.slice(start, start + limit);

  return {
    items,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}

export function getBookById(id: string): Book | undefined {
  return books.find((b) => b.id === id);
}

export function getRelatedBooks(id: string, limit = 4): Book[] {
  const book = getBookById(id);
  if (!book) return [];
  return books
    .filter((b) => b.id !== id && b.category === book.category)
    .slice(0, limit);
}
