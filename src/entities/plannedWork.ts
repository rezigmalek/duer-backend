import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  JoinColumn,
} from 'typeorm';
import { Municipality } from './municipality.js';
import { Daira } from './daira.js';
import { Unit } from './unit.js';

@Entity('planned_work')
export class PlannedWork {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('varchar', { nullable: false })
  name: string;

  @Column('varchar', { nullable: false })
  type: string;

  @Column('timestamptz', { nullable: false, name: 'planned_date' })
  plannedDate: Date;

  @Column('uuid', { nullable: true, name: 'municipality_id' })
  municipalityId: string | null;

  @ManyToOne(() => Municipality, { nullable: true })
  @JoinColumn({ name: 'municipality_id' })
  municipality: Municipality | null;

  @Column('uuid', { nullable: true, name: 'daira_id' })
  dairaId: string | null;

  @ManyToOne(() => Daira, { nullable: true })
  @JoinColumn({ name: 'daira_id' })
  daira: Daira | null;

  @Column('uuid', { nullable: true, name: 'unit_id' })
  unitId: string | null;

  @ManyToOne(() => Unit, { nullable: true })
  @JoinColumn({ name: 'unit_id' })
  unit: Unit | null;

  @Column('uuid', { nullable: true, name: 'bpu_id' })
  bpuId: string | null;
}