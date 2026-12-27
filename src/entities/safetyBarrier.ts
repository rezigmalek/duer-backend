import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('safety_barrier')
export class SafetyBarrier {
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

  @Column('varchar', { nullable: true, name: 'furniture_type' })
  furnitureType: string | null;

  @Column('varchar', { nullable: true })
  material: string | null;

  @Column('numeric', { nullable: true, name: 'length_ml' })
  lengthMl: string | null;

  @Column('integer', { nullable: true })
  quantity: number | null;

  @Column('varchar', { nullable: true, name: 'intervention_nature' })
  interventionNature: string | null;
}