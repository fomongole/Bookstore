export type BookCategory =
  | 'FICTION'
  | 'NON_FICTION'
  | 'SCIENCE'
  | 'TECHNOLOGY'
  | 'HISTORY'
  | 'BIOGRAPHY'
  | 'MYSTERY'
  | 'ROMANCE'
  | 'FANTASY'
  | 'SELF_HELP'
  | 'BUSINESS'
  | 'OTHER';

export interface Book {
  id: string;
  title: string;
  description?: string;
  isbn?: string;
  price: number;
  category: BookCategory;
  coverImage?: string;
  authorId: string;
  author?: Pick<import('./user.types').User, 'id' | 'name'>;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateBookDto {
  title: string;
  description?: string;
  isbn?: string;
  price: number;
  category: BookCategory;
  coverImage?: string;
}

export interface UpdateBookDto {
  title?: string;
  description?: string;
  isbn?: string;
  price?: number;
  category?: BookCategory;
  coverImage?: string;
}

// Used by readers when browsing/searching
export interface BookQueryDto {
  search?: string;       // matches title or description
  category?: BookCategory;
  authorId?: string;
  page?: number;
  limit?: number;
}