import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('bra')
export class Bra {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('varchar', { nullable: false })
  reference: string;

  @Column('timestamptz', { nullable: false, name: 'start_date' })
  startDate: Date;

  @Column('timestamptz', { nullable: false, name: 'end_date' })
  endDate: Date;

  @Column('integer', { nullable: false })
  year: number;

  @Column('integer', { nullable: false })
  version: number;

  @Column('boolean', { nullable: false, name: 'is_closed' })
  isClosed: boolean;
}