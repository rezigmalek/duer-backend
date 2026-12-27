import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('traffic_light_signage')
export class TrafficLightSignage {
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
  intersection: string | null;

  @Column('varchar', { nullable: true, name: 'equipment_type' })
  equipmentType: string | null;
}