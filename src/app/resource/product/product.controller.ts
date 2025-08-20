import { Controller, Get } from "@nestjs/common";
import { ProductService } from "./product.service";


@Controller('product') 
export class ProductController{
    constructor(private readonly productservice:ProductService){}
    @Get()
    getProduct(){
        return this.productservice.getProduct(); 
    }
}