import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Brm } from './brm.js';

@Entity('brh')
export class Brh {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('varchar', { nullable: false })
  reference: string;

  @Column('timestamptz', { nullable: false, name: 'start_date' })
  startDate: Date;

  @Column('timestamptz', { nullable: false, name: 'end_date' })
  endDate: Date;

  @Column('integer', { nullable: false, name: 'week_number' })
  weekNumber: number;

  @Column('integer', { nullable: false })
  version: number;

  @Column('boolean', { nullable: false, name: 'is_closed' })
  isClosed: boolean;

  @Column('uuid', { nullable: true, name: 'brm_id' })
  brmId: string | null;

  @ManyToOne(() => Brm, { nullable: true })
  @JoinColumn({ name: 'brm_id' })
  brm: Brm | null;
}