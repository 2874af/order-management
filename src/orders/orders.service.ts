import { Injectable, NotFoundException } from '@nestjs/common';
import { Order, Status, Category } from './orders.model';

@Injectable()
export class OrdersService {
    private orders: Order[] = [
        {
            id: "uuid",
            userId: "fk",
            customer: "Join",
            catgories: Category.Electronics,
            product: "Laptop",
            quantity: 1,
            status: "pending",
        }
    ];

    orderList():string{
        return "order list";
    }

    getAllOrders():Order[]{
        return this.orders;
    }

    getOrderById(id: string): Order {
        const order = this.orders.find(o => o.id === id);

        if (!order){
            throw new NotFoundException("Can not find this order");
        }
        return order;

    }

    getOrderByUserId(userId: string): Order[] {
        const ordersOfUser = this.orders.filter(o => o.userId === userId);

        return ordersOfUser;
    }
}
