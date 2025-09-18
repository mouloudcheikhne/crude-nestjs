import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './DTO/CreateProduct';

@Controller('product')
export class ProductController {
  constructor(private readonly productservice: ProductService) {}
  @Get()
  getAllProducts() {
    return this.productservice.getAllProducts();
  }
  @Post('/add')
  createProduct(@Body() dto: CreateProductDto) {
    return this.productservice.createProduct(dto);
  }
  @Put('/update/:id')
  updateProduct(@Param('id') id: number, @Body() dto: CreateProductDto) {
    return this.productservice.updateProduct(id, dto);
  }
  @Delete('/delete/:id')
  deleteProduct(@Param('id') id: number) {
    return this.productservice.deleteProduct(id);
  }
}
