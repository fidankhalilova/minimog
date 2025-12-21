// global.d.ts
import { Prisma } from "@prisma/client";

declare global {
  interface Product {
    id: string;
    name: string;
    price: number;
    hoverURL: string;
    imgURL: string;
    colors: string[];
    tag: string;
    size: string[];
    createdAt: Date;
    updatedAt: Date;
  }
}
