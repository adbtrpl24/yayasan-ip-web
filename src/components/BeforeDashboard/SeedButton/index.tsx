'use client'

import React, { Fragment, useCallback, useState } from 'react'
import { toast } from '@payloadcms/ui'

import './index.scss'

const SuccessMessage: React.FC = () => (
  <div>
    Database berhasil di-seed! Anda sekarang dapat{' '}
    <a target="_blank" href="/">
      mengunjungi website
    </a>
  </div>
)

export const SeedButton: React.FC = () => {
  const [loading, setLoading] = useState(false)
  const [seeded, setSeeded] = useState(false)
  const [error, setError] = useState<null | string>(null)

  const handleClick = useCallback(
    async (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault()

      if (seeded) {
        toast.info('Database sudah berhasil di-seed.')
        return
      }
      if (loading) {
        toast.info('Proses seeding sedang berjalan...')
        return
      }
      if (error) {
        toast.error('Terjadi error, silakan muat ulang halaman dan coba lagi.')
        return
      }

      setLoading(true)

      try {
        toast.promise(
          new Promise((resolve, reject) => {
            try {
              fetch('/next/seed', { method: 'POST', credentials: 'include' })
                .then((res) => {
                  if (res.ok) {
                    resolve(true)
                    setSeeded(true)
                  } else {
                    reject('Gagal melakukan seeding data.')
                  }
                })
                .catch((error) => {
                  reject(error)
                })
            } catch (error) {
              reject(error)
            }
          }),
          {
            loading: 'Sedang menyiapkan dan seeding data Yayasan Insan Priangan...',
            success: <SuccessMessage />,
            error: 'Terjadi error saat seeding.',
          },
        )
      } catch (err) {
        const error = err instanceof Error ? err.message : String(err)
        setError(error)
      } finally {
        setLoading(false)
      }
    },
    [loading, seeded, error],
  )

  let message = ''
  if (loading) message = ' (sedang memproses...)'
  if (seeded) message = ' (selesai!)'
  if (error) message = ` (error: ${error})`

  return (
    <Fragment>
      <button className="seedButton" onClick={handleClick} disabled={loading}>
        {loading ? 'Sedang Seeding...' : 'Seed Data Yayasan Insan Priangan'}
      </button>
      {message}
    </Fragment>
  )
}
