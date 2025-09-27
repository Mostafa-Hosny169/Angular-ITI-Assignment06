import { ICategory } from "./ICategory";

export interface IProduct {
//   "id": 0,
// "title": "string",
// "price": 0.1,
// "description": "string",
// "category": "string",
// "image": "http://example.com"
// }
  id: number;
  title: string;
  price: number;
  description : string
  Cateogry : ICategory;
  image: string;
}