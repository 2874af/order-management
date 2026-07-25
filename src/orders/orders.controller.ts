import { Controller, Get, Param } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
    constructor(private readonly ordersService: OrdersService){};

    @Get()
    orderList(){
        return this.ordersService.orderList;
    }

    @Get()
    getAllOrder(){
        return this.ordersService.getAllOrders;
    }

    @Get(":id")
    getOrderById(@Param("id") id:string){
        return this.ordersService.getOrderById(id);
    }
    
    @Get("users/:userId")
    getOrdersByUserId(@Param("userId") userId: string){
        return this.ordersService.getOrderByUserId(userId);
    }

}
