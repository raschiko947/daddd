import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';

import { OrderItem } from '../../order-items/entities/order-item.entity';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column('text')
  description!: string;

  @Column()
  category!: string;

  @Column('decimal', {
    precision: 10,
    scale: 2,
  })
  price!: number;

  @Column()
  image!: string;

  @Column('decimal', {
    precision: 2,
    scale: 1,
    default: 5,
  })
  rating!: number;

  @Column({
    default: false,
  })
  is_popular!: boolean;

  @Column({
    type: 'int',
    default: 0,
  })
  stock!: number;

  @OneToMany(
    () => OrderItem,
    (orderItem) => orderItem.product,
  )
  orderItems!: OrderItem[];

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}