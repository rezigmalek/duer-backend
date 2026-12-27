import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Unit } from './unit.js';
import { User } from './user.js';
import { Municipality } from './municipality.js';
import { Brh } from './brh.js';
import { Brm } from './brm.js';
import { Bra } from './bra.js';
import { BrqEquipment } from './brqEquipment.js';

@Entity('brq')
export class Brq {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('varchar', { nullable: false })
  reference: string;

  @Column('uuid', { nullable: false, name: 'unit_id' })
  unitId: string;

  @Column('uuid', { nullable: false, name: 'user_id' })
  userId: string;

  @Column('uuid', { nullable: true, name: 'municipality_id' })
  municipalityId: string | null;

  @Column('text', { nullable: true })
  address: string | null;

  @Column('timestamptz', { nullable: false })
  date: Date;

  @Column('text', { nullable: true })
  observation: string | null;

  @Column('varchar', { nullable: false })
  status: string;

  @Column('text', { nullable: true, name: 'photo_before' })
  photoBefore: string | null;

  @Column('text', { nullable: true, name: 'photo_after' })
  photoAfter: string | null;

  @Column('uuid', { nullable: true, name: 'brh_id' })
  brhId: string | null;

  @Column('uuid', { nullable: true, name: 'brm_id' })
  brmId: string | null;

  @Column('uuid', { nullable: true, name: 'bra_id' })
  braId: string | null;

  @ManyToOne(() => Unit, { nullable: false })
  @JoinColumn({ name: 'unit_id' })
  unit: Unit;

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Municipality, { nullable: true })
  @JoinColumn({ name: 'municipality_id' })
  municipality: Municipality | null;

  @ManyToOne(() => Brh, { nullable: true })
  @JoinColumn({ name: 'brh_id' })
  brh: Brh | null;

  @ManyToOne(() => Brm, { nullable: true })
  @JoinColumn({ name: 'brm_id' })
  brm: Brm | null;

  @ManyToOne(() => Bra, { nullable: true })
  @JoinColumn({ name: 'bra_id' })
  bra: Bra | null;

  @OneToMany(() => BrqEquipment, (link) => link.brq)
  equipmentLinks: BrqEquipment[];
}