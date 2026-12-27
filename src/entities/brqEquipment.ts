import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Brq } from './brq.js';

@Entity('brq_equipment')
export class BrqEquipment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid', { name: 'brq_id', nullable: true })
  brqId: string;

  @ManyToOne(() => Brq, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'brq_id' })
  brq: Brq;

  @Column('varchar', { name: 'equipment_type', nullable: false })
  equipmentType: string;

  // Polymorphic reference: resolve the target table using equipmentType.
  @Column('uuid', { name: 'equipment_id', nullable: false })
  equipmentId: string;
}