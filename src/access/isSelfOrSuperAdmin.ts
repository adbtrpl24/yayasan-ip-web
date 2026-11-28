import type { Access, AccessArgs } from 'payload'
import type { User } from '@/payload-types'
import { checkRole } from './checkRole'

export const isSelfOrSuperAdmin: Access = ({ req: { user } }: AccessArgs<User>) => {
  if (!user) return false
  if (checkRole(['superadmin'], user)) return true
  return {
    id: {
      equals: user.id,
    },
  }
}
