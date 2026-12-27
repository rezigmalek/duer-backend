import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Daira } from './daira.js';

@Entity('municipality')
export class Municipality {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('varchar', { nullable: false })
  name: string;

  @Column('varchar', { nullable: false })
  reference: string;

  @Column('uuid', { nullable: false, name: 'daira_id' })
  dairaId: string;

  @ManyToOne(() => Daira, { nullable: false })
  @JoinColumn({ name: 'daira_id' })
  daira: Daira;
}