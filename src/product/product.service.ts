import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Product } from './product.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateProductDto } from './DTO/CreateProduct';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly ProductRepositoriy: Repository<Product>,
  ) {}
  getAllProducts() {
    return this.ProductRepositoriy.find();
  }
  createProduct(dto: CreateProductDto) {
    const newProduct = this.ProductRepositoriy.create(dto);
    return this.ProductRepositoriy.save(newProduct);
  }
  getProductById(id: number) {
    return this.ProductRepositoriy.findOne({ where: { id } });
  }
  updateProduct(id: number, dto: CreateProductDto) {
    return this.ProductRepositoriy.update({ id }, dto);
  }
  deleteProduct(id: number) {
    return this.ProductRepositoriy.delete({ id });
  }
}
