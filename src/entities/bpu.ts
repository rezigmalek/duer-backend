import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { PlannedWork } from './plannedWork.js';

@Entity('bpu')
export class Bpu {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('varchar', { nullable: false })
  name: string;

  @Column('int', { nullable: true, name: 'unit_price' })
  unitPrice: number | null;

  @Column('uuid', { nullable: true, name: 'planned_work_id' })
  plannedWorkId: string | null;

  @OneToOne(() => PlannedWork, { nullable: true })
    @JoinColumn({ name: 'planned_work_id' })
    plannedWork: PlannedWork | null;
}