import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Municipality } from './municipality.js';
import { Daira } from './daira.js';

@Entity('unit')
export class Unit {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('varchar', { nullable: false })
  name: string;

  @Column('uuid', { nullable: false, name: 'municipality_id' })
  municipalityId: string;

  @Column('uuid', { nullable: false, name: 'daira_id' })
  dairaId: string;

  @ManyToOne(() => Municipality, { nullable: false })
  @JoinColumn({ name: 'municipality_id' })
  municipality: Municipality;

  @ManyToOne(() => Daira, { nullable: false })
  @JoinColumn({ name: 'daira_id' })
  daira: Daira;
}