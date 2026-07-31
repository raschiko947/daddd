import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import {
  Repository,
  DataSource,
} from 'typeorm';

import { CheckoutDto } from './dto/checkout.dto';

import { Order } from '../orders/entities/order.entity';
import { OrderItem } from '../order-items/entities/order-item.entity';
import { Product } from '../products/entities/product.entity';

@Injectable()
export class CheckoutService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,

    @InjectRepository(OrderItem)
    private readonly orderItemRepository: Repository<OrderItem>,

    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,

    private readonly dataSource: DataSource,
  ) {}

  async checkout(checkoutDto: CheckoutDto) {
    console.log('========== BODY CHECKOUT ==========');
    console.log(checkoutDto);

    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();

    await queryRunner.startTransaction();

    try {

      const semuaProduk = await queryRunner.manager.find(Product);

      console.log('========== SEMUA PRODUK ==========');
      console.log(semuaProduk);

      let totalPrice = 0;

      const products: Product[] = [];

      for (const item of checkoutDto.items) {

        console.log('--------------------------');
        console.log('TYPE ID :', typeof item.id);
        console.log('VALUE ID:', item.id);

        const product = await queryRunner.manager.findOne(Product, {
          where: {
            id: Number(item.id),
          },
        });

        console.log('HASIL QUERY:', product);

        if (!product) {
          throw new BadRequestException(
            `Produk dengan ID ${item.id} tidak ditemukan`,
          );
        }

        if (product.stock < item.quantity) {
          throw new BadRequestException(
            `Stock ${product.name} tidak mencukupi`,
          );
        }

        totalPrice += Number(product.price) * item.quantity;

        products.push(product);
      }

      const order = queryRunner.manager.create(Order, {
        customerName: checkoutDto.customerName,
        phone: checkoutDto.phone,
        address: checkoutDto.address,
        note: checkoutDto.note,
        paymentMethod: checkoutDto.paymentMethod,
        totalPrice,
        status: 'Pending',
      });

      await queryRunner.manager.save(order);

      for (let i = 0; i < checkoutDto.items.length; i++) {

        const item = checkoutDto.items[i];
        const product = products[i];

        const orderItem = queryRunner.manager.create(OrderItem, {
          order,
          product,
          quantity: item.quantity,
          price: Number(product.price),
          subtotal: Number(product.price) * item.quantity,
        });

        await queryRunner.manager.save(orderItem);

        product.stock -= item.quantity;

        await queryRunner.manager.save(product);
      }

      await queryRunner.commitTransaction();

      return {
        success: true,
        message: 'Checkout berhasil',
        order,
      };

    } catch (error) {

      await queryRunner.rollbackTransaction();

      throw error;

    } finally {

      await queryRunner.release();

    }
  }
}