import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';

import { OrderItem } from '../../order-items/entities/order-item.entity';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  customerName!: string;

  @Column()
  phone!: string;

  @Column('text')
  address!: string;

  @Column({
    type: 'text',
    nullable: true,
  })
  note?: string;

  @Column()
  paymentMethod!: string;

  @Column('decimal', {
    precision: 10,
    scale: 2,
  })
  totalPrice!: number;

  @Column({
    default: 'Pending',
  })
  status!: string;

  @OneToMany(
    () => OrderItem,
    (item) => item.order,
    {
      cascade: true,
    },
  )
  items!: OrderItem[];

  @CreateDateColumn()
  createdAt!: Date;
}