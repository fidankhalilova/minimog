import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
export interface PrismaProduct {
  id: string;
  name: string;
  price: number;
  hoverURL: string;
  imgURL: string;
  colors: string[];
  tagId?: string | null;
  tag?: string;
  size?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface FrontendProduct {
  id: string;
  name: string;
  price: number;
  hoverURL: string;
  imgURL: string;
  colors: string[];
  tag: string;
  size: string[];
  createdAt: string;
  updatedAt: string;
}
export function transformProduct(
  prismaProduct: PrismaProduct
): FrontendProduct {
  return {
    ...prismaProduct,
    tag: prismaProduct.tag || (prismaProduct.tagId ? "hot" : "new"),
    size: prismaProduct.size || [],
    createdAt: prismaProduct.createdAt.toISOString(),
    updatedAt: prismaProduct.updatedAt.toISOString(),
  };
}
