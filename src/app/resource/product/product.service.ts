import { Injectable } from "@nestjs/common";


const productdata={
    "name":"prime", 
    "price":12
}

@Injectable()
export class ProductService{
    getProduct(){
        return productdata; 
    }
}