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
    name: string;
    id: string;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    description: string | null;
    image: string | null;
}>;
export declare const getCategories: (search?: string, includeDeleted?: boolean) => Promise<({
    _count: {
        restaurants: number;
    };
} & {
    name: string;
    id: string;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    description: string | null;
    image: string | null;
})[]>;
export declare const getCategoryById: (id: string, includeDeleted?: boolean) => Promise<{
    _count: {
        restaurants: number;
    };
} & {
    name: string;
    id: string;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    description: string | null;
    image: string | null;
}>;
export declare const updateCategory: (id: string, data: UpdateCategoryDTO) => Promise<{
    name: string;
    id: string;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    description: string | null;
    image: string | null;
}>;
export declare const deleteCategory: (id: string) => Promise<{
    name: string;
    id: string;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    description: string | null;
    image: string | null;
}>;
//# sourceMappingURL=category.service.d.ts.map