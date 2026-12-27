import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('horizontal_signage')
export class HorizontalSignage {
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

  @Column('varchar', { nullable: true, name: 'marking_type' })
  markingType: string | null;

  @Column('varchar', { nullable: true, name: 'product_nature' })
  productNature: string | null;

  @Column('varchar', { nullable: true, name: 'marking_color' })
  markingColor: string | null;

  @Column('numeric', { nullable: true, name: 'band_width' })
  bandWidth: string | null;

  @Column('integer', { nullable: true })
  quantity: number | null;
}