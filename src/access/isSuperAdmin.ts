import type { Access, AccessArgs } from 'payload'
import type { User } from '@/payload-types'
import { checkRole } from './checkRole'

export const isSuperAdmin: Access = ({ req: { user } }: AccessArgs<User>) => {
  return checkRole(['superadmin'], user)
}
