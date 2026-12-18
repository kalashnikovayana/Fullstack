export interface Book {
  id: string;
  title: string;
  authors: string[];
  description: string;
  subjects: string[];
  year: number;
  genre: string;
  cover: BookCover;
  openLibraryKey: null;
  createdAt: string;
}

interface BookCover {
  bg: string;
  fg: string;
}

// interface BookReview {
//   author: string;
//   publishedAt: string;
//   text: string;
//   rating: number;
// }
