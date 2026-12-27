import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Bra } from './bra.js';

@Entity('brm')
export class Brm {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('varchar', { nullable: false })
  reference: string;

  @Column('timestamptz', { nullable: false, name: 'start_date' })
  startDate: Date;

  @Column('timestamptz', { nullable: false, name: 'end_date' })
  endDate: Date;

  @Column('integer', { nullable: false, name: 'month_number' })
  monthNumber: number;

  @Column('integer', { nullable: false })
  version: number;

  @Column('boolean', { nullable: false, name: 'is_closed' })
  isClosed: boolean;

  @Column('uuid', { nullable: true, name: 'bra_id' })
  braId: string | null;

  @ManyToOne(() => Bra, { nullable: true })
  @JoinColumn({ name: 'bra_id' })
  bra: Bra | null;
}