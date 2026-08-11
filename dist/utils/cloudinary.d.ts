export declare const uploadToCloudinary: (fileBuffer: Buffer, mimetype: string, folder?: string) => Promise<{
    url: string;
    public_id: string;
}>;
export declare const deleteFromCloudinary: (publicId: string) => Promise<boolean>;
//# sourceMappingURL=cloudinary.d.ts.map