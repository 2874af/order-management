export enum Category {
    Electronics = "electronics",
    Clothing = "clothing",
    Food = "food",
    Book = "book",
};

export type Status = "failed" | "pending" | "delivered" | "completed";

export type Order = {
    id: string,
    userId: string,
    customer: string,
    catgories: Category,
    product: string,
    quantity: number,
    status: Status,
}