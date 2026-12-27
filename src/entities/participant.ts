import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('participant')
export class Participant {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('varchar', { nullable: true })
  username: string | null;

  @Column('uuid', { nullable: false, name: 'brq_id' })
  brqId: string | null;

  @Column('uuid', { nullable: false, name: 'user_id' })
  userId: string | null;

  @Column('uuid', { nullable: false, name: 'unit_id' })
  unitId: string | null;

  @Column('varchar', { nullable: true, name: 'brq_reference' })
  brqReference: string | null;
}