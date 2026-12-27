import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('vertical_signage')
export class VerticalSignage {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('varchar', { nullable: true })
  name: string | null;

  @Column('varchar', { nullable: true })
  state: string | null;

  @Column('text', { nullable: true, name: 'equipment_photo' })
  equipmentPhoto: string | null;

  @Column('double precision', { nullable: true })
  latitude: number | null;

  @Column('double precision', { nullable: true })
  longitude: number | null;

  @Column('text', { nullable: true })
  description: string | null;

  @Column('varchar', { nullable: true })
  reference: string | null;

  @Column('varchar', { nullable: true })
  category: string | null;

  @Column('varchar', { nullable: true })
  dimensions: string | null;

  @Column('varchar', { nullable: true })
  support: string | null;

  @Column('varchar', { nullable: true, name: 'intervention_type' })
  interventionType: string | null;

  @Column('varchar', { nullable: true })
  distinction: string | null;
}