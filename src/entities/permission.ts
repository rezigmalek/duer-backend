import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { User } from './user.js';

@Entity('permission')
export class Permission {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid', { nullable: false, name: 'element_id' })
  elementId: string;

  @Column('varchar', { nullable: false, name: 'element_type' })
  elementType: string;

  @Column('uuid', { nullable: false, name: 'granted_by' })
  grantedBy: string;

  @Column('uuid', { nullable: false, name: 'granted_to' })
  grantedTo: string;

  @Column('varchar', { nullable: false, name: 'permission_type' })
  permissionType: string;

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'granted_by' })
  grantor: User;

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'granted_to' })
  grantee: User;
}