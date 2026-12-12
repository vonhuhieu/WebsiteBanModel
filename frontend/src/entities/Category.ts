export interface SubCategory {
  name: string;
  count: number;
}

export interface Category {
  id: string;
  name: string;
  displayName: string;
  totalCount: number;
  subcategories: SubCategory[];
}
