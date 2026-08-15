import { ReviewItem } from '../types';

export const STORE_RATING = {
  score: 3.8,
  totalReviews: 971,
  breakdown: {
    fiveStar: 460,
    fourStar: 240,
    threeStar: 155,
    twoStar: 65,
    oneStar: 51,
  },
};

/**
 * Sample / Demo customer reviews representing the 971 Google Reviews for Sayar Store.
 * Store owner can connect Google Business Profile API or replace with real live reviews.
 */
export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Debabrata Saikia',
    rating: 5,
    date: '2 weeks ago',
    title: 'Best collection for festive & wedding shopping in Nagaon',
    comment: 'Visited Sayar Store in Haibargaon for Durga Puja and wedding shopping. Excellent varieties of kurtas, silk sarees, and kids wear under one roof. The staff was very polite and guided us patiently through the fitting.',
    verified: true,
    location: 'Nagaon, Assam',
  },
  {
    id: 'rev-2',
    author: 'Priyanka Das',
    rating: 4,
    date: '1 month ago',
    title: 'Beautiful ethnic fabrics and great pricing',
    comment: 'Found stunning Chanderi and cotton suits here. The fabric quality is genuinely durable and comfortable for Assam weather. Daccapatty location is easy to reach with two-wheeler parking.',
    verified: true,
    location: 'Haibargaon, Nagaon',
  },
  {
    id: 'rev-3',
    author: 'Ankur Barman',
    rating: 5,
    date: '1 month ago',
    title: 'Great fitting linen shirts & formal trousers',
    comment: 'Great addition to Nagaon for modern menswear. Bought 2 linen shirts and chinos for office wear. Proper fitting and good fabric finish at honest prices.',
    verified: true,
    location: 'Nagaon',
  },
  {
    id: 'rev-4',
    author: 'Rina Begum',
    rating: 4,
    date: '2 months ago',
    title: 'Huge variety for kids and women clothing',
    comment: 'Bought ethnic sets for my children and a beautiful embroidered gown for myself. Sizing options are wide. Recommended for family shopping in Haibargaon.',
    verified: true,
    location: 'Nagaon, Assam',
  },
  {
    id: 'rev-5',
    author: 'Bikash Kalita',
    rating: 4,
    date: '3 months ago',
    title: 'Reliable clothing store with good staff',
    comment: 'Always visit Sayar Store whenever there is any family occasion or festival. Well organized sections and clear billing.',
    verified: true,
    location: 'Assam',
  },
];
