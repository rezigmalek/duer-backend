import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('bus_shelter')
export class BusShelter {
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

  @Column('varchar', { nullable: true, name: 'original_manager' })
  originalManager: string | null;

  @Column('varchar', { nullable: true, name: 'structure_state' })
  structureState: string | null;

  @Column('varchar', { nullable: true, name: 'roof_state' })
  roofState: string | null;

  @Column('varchar', { nullable: true, name: 'glass_panels_state' })
  glassPanelsState: string | null;

  @Column('varchar', { nullable: true, name: 'polycarbonate_panels_state' })
  polycarbonatePanelsState: string | null;

  @Column('varchar', { nullable: true, name: 'benches_state' })
  benchesState: string | null;
}