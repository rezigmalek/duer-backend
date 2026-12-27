import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { User } from './user.js';

@Entity('history')
export class History {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid', { nullable: false, name: 'user_id' })
  userId: string;

  @Column('uuid', { nullable: false, name: 'element_id' })
  elementId: string;

  @Column('varchar', { nullable: false })
  action: string;

  @Column('varchar', { nullable: true, name: 'element_reference' })
  elementReference: string | null;

  @Column('varchar', { nullable: false, name: 'element_type' })
  elementType: string;

  @Column('text', { nullable: true })
  description: string | null;

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'user_id' })
  user: User;
}