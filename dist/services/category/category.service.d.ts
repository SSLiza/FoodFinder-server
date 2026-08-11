export interface CreateCategoryDTO {
    name: string;
    description?: string;
    image?: string;
}
export interface UpdateCategoryDTO {
    name?: string;
    description?: string;
    image?: string;
}
export declare const createCategory: (data: CreateCategoryDTO) => Promise<{
    id: string;
    name: string;
    description: string | null;
    image: string | null;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
}>;
export declare const getCategories: (search?: string, includeDeleted?: boolean) => Promise<({
    _count: {
        restaurants: number;
    };
} & {
    id: string;
    name: string;
    description: string | null;
    image: string | null;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
})[]>;
export declare const getCategoryById: (id: string, includeDeleted?: boolean) => Promise<{
    _count: {
        restaurants: number;
    };
} & {
    id: string;
    name: string;
    description: string | null;
    image: string | null;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
}>;
export declare const updateCategory: (id: string, data: UpdateCategoryDTO) => Promise<{
    id: string;
    name: string;
    description: string | null;
    image: string | null;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
}>;
export declare const deleteCategory: (id: string) => Promise<{
    id: string;
    name: string;
    description: string | null;
    image: string | null;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
}>;
//# sourceMappingURL=category.service.d.ts.map