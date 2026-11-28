import type { Access, AccessArgs } from 'payload'
import type { User } from '@/payload-types'
import { checkRole } from './checkRole'

export const isAdminDonasi: Access = ({ req: { user } }: AccessArgs<User>) => {
  return checkRole(['admin_donasi'], user)
}
