import type { Review, RatingDistribution } from '../types';

export const mockReviews: Review[] = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    avatar: 'SM',
    date: 'Oct 12, 2024',
    rating: 5,
    title: 'Life-changing read',
    text: "This book touched my soul in ways I didn't expect. The way Shafak weaves two timelines together is pure magic. I found myself highlighting passages and coming back to them days later. The forty rules feel like a guide to living with more love and presence.",
    verified: true,
  },
  {
    id: 2,
    name: 'Ahmed Karimi',
    avatar: 'AK',
    date: 'Sep 28, 2024',
    rating: 5,
    title: 'A spiritual journey',
    text: 'Beautifully written and deeply moving. The characters of Shams and Rumi are brought to life so vividly that I felt like I was walking the streets of Konya myself. Highly recommend for anyone seeking meaning.',
    verified: true,
  },
  {
    id: 3,
    name: 'Emily Chen',
    avatar: 'EC',
    date: 'Sep 15, 2024',
    rating: 4,
    title: 'Slow start, but worth it',
    text: "Took me a while to get into the parallel storylines, but once everything clicked, I couldn't put it down. The writing is lyrical and the ending is beautiful. A solid 4 stars from me.",
    verified: false,
  },
];

export const ratingDistribution: RatingDistribution[] = [
  { stars: 5, count: 240 },
  { stars: 4, count: 55 },
  { stars: 3, count: 15 },
  { stars: 2, count: 6 },
  { stars: 1, count: 4 },
];
