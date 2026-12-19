export type Book = {
  title: string
  author: string
}

export type BookCategory = {
  id: string
  title: string
  description: string
  books: Book[]
}

export const bookCategories: BookCategory[] = [
  {
    id: 'mindset',
    title: 'Mindset & Habits',
    description: 'How I think, focus and build better systems.',
    books: [
      { title: 'Atomic Habits', author: 'James Clear' },
      { title: 'Mindset: The New Psychology of Success', author: 'Carol S. Dweck' },
      { title: 'The Power of Habit', author: 'Charles Duhigg' },
      { title: 'The Power of Positive Thinking', author: 'Norman Vincent Peale' },
      { title: 'The Power of Your Subconscious Mind', author: 'Joseph Murphy' },
      { title: 'The Secret', author: 'Rhonda Byrne' },
      { title: 'The Talent Code', author: 'Daniel Coyle' },
    ],
  },
  {
    id: 'productivity',
    title: 'Productivity & Routines',
    description: 'Small daily choices that compound into meaningful work.',
    books: [
      { title: 'Managing Oneself', author: 'Peter F. Drucker' },
      { title: 'The 4-Hour Workweek', author: 'Timothy Ferriss' },
      { title: 'The 5 AM Club', author: 'Robin Sharma' },
      { title: 'The 7 Habits of Highly Effective People', author: 'Stephen R. Covey' },
      { title: 'The Miracle Morning', author: 'Hal Elrod' },
    ],
  },
  {
    id: 'business',
    title: 'Business & Money',
    description: 'Building things, understanding value and thinking long term.',
    books: [
      { title: 'One Thousand Ways to Make $1000', author: 'F. C. Minaker' },
      { title: 'Rich Dad Poor Dad', author: 'Robert T. Kiyosaki' },
      { title: 'Start with Why', author: 'Simon Sinek' },
      { title: 'The Lean Startup', author: 'Eric Ries' },
      { title: 'The Richest Man in Babylon', author: 'George S. Clason' },
      { title: 'Think and Grow Rich', author: 'Napoleon Hill' },
      { title: 'Zero to One', author: 'Peter Thiel with Blake Masters' },
    ],
  },
  {
    id: 'people',
    title: 'People & Influence',
    description: 'Winning friends, persuading honestly and understanding relationships.',
    books: [
      { title: 'How to Stop Worrying and Start Living', author: 'Dale Carnegie' },
      { title: 'How to Win Friends and Influence People', author: 'Dale Carnegie' },
      { title: 'Influence: The Psychology of Persuasion', author: 'Robert B. Cialdini' },
      { title: 'The Five Love Languages', author: 'Gary Chapman' },
      { title: 'The Four Agreements', author: 'Don Miguel Ruiz' },
      { title: 'The Greatest Salesman in the World', author: 'Og Mandino' },
    ],
  },
  {
    id: 'philosophy',
    title: 'Philosophy & Life',
    description: 'Perspective, discipline and staying steady through setbacks.',
    books: [
      { title: '12 Rules for Life', author: 'Jordan B. Peterson' },
      { title: 'The 48 Laws of Power', author: 'Robert Greene' },
      { title: 'The Obstacle Is the Way', author: 'Ryan Holiday' },
      { title: 'The Power of Now', author: 'Eckhart Tolle' },
    ],
  },
  {
    id: 'stories',
    title: 'Stories & Memoir',
    description: 'Lives and fables that stay with you long after the last page.',
    books: [
      { title: 'Siddhartha', author: 'Hermann Hesse' },
      { title: 'The Alchemist', author: 'Paulo Coelho' },
      { title: 'The Diary of a Young Girl', author: 'Anne Frank' },
      { title: 'The Monk Who Sold His Ferrari', author: 'Robin Sharma' },
      { title: 'Wings of Fire', author: 'A. P. J. Abdul Kalam with Arun Tiwari' },
    ],
  },
]

export const totalBooks = bookCategories.reduce((total, category) => total + category.books.length, 0)
