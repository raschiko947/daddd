import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { Order } from './entities/order.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
  ) {}

  async create(order: Partial<Order>) {
    const newOrder = this.orderRepository.create(order);

    return await this.orderRepository.save(newOrder);
  }

  async findAll() {
    return await this.orderRepository.find({
      relations: ['items'],
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async findOne(id: number) {
    const order = await this.orderRepository.findOne({
      where: { id },
      relations: ['items'],
    });

    if (!order) {
      throw new NotFoundException('Order tidak ditemukan');
    }

    return order;
  }

  async update(id: number, data: Partial<Order>) {
    await this.orderRepository.update(id, data);

    return this.findOne(id);
  }

  async remove(id: number) {
    const order = await this.findOne(id);

    await this.orderRepository.remove(order);

    return {
      message: 'Order berhasil dihapus',
    };
  }
}