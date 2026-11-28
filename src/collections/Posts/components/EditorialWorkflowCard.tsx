'use client'

import React from 'react'
import { useAuth, useField } from '@payloadcms/ui'
import type { User } from '@/payload-types'

export const EditorialWorkflowCard: React.FC = () => {
  const { user } = useAuth<User>()

  // Fields from Posts collection
  const editorialStatusField = useField<string>({ path: 'editorialStatus' })
  const submissionActionField = useField<string>({ path: 'submissionAction' })
  const revisionNotesField = useField<string>({ path: 'revisionNotes' })
  const reviewedAtField = useField<string>({ path: 'reviewedAt' })

  const editorialStatus = editorialStatusField?.value || 'draft'
  const submissionAction = submissionActionField?.value || 'draft'
  const revisionNotes = revisionNotesField?.value || ''
  const reviewedAt = reviewedAtField?.value || ''

  // Determine user permissions
  const roles = user?.roles || []
  const isSuperAdmin = roles.includes('superadmin')
  const isAdminKonten = isSuperAdmin || roles.includes('admin_konten')
  const isKontributor = !isAdminKonten && roles.includes('kontributor')

  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr)
      if (isNaN(d.getTime())) return dateStr
      return d.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    } catch {
      return dateStr
    }
  }

  // Status configuration definitions
  const statusMeta: Record<
    string,
    {
      label: string
      badgeBg: string
      badgeColor: string
      badgeBorder: string
      icon: string
      kontributorDesc: string
      editorDesc: string
    }
  > = {
    draft: {
      label: 'Draf Penulis',
      badgeBg: 'var(--theme-elevation-150, #f3f4f6)',
      badgeColor: 'var(--theme-elevation-700, #4b5563)',
      badgeBorder: 'var(--theme-elevation-300, #d1d5db)',
      icon: '📝',
      kontributorDesc:
        'Artikel ini masih berupa draf pribadi. Setelah naskah selesai ditulis, aktifkan tombol pengajuan di bawah untuk mengajukannya ke meja redaksi.',
      editorDesc: 'Naskah masih berstatus draf oleh penulis dan belum diajukan untuk verifikasi.',
    },
    submitted: {
      label: 'Menunggu Verifikasi',
      badgeBg: '#eff6ff',
      badgeColor: '#1d4ed8',
      badgeBorder: '#93c5fd',
      icon: '⏳',
      kontributorDesc:
        'Naskah telah diajukan ke meja redaksi dan sedang menunggu antrean peninjauan oleh editor.',
      editorDesc:
        'Naskah telah diajukan oleh kontributor dan memerlukan verifikasi serta peninjauan dari meja redaksi.',
    },
    revision_needed: {
      label: 'Perlu Revisi',
      badgeBg: '#fff7ed',
      badgeColor: '#c2410c',
      badgeBorder: '#fed7aa',
      icon: '⚠️',
      kontributorDesc:
        'Dewan redaksi meminta perbaikan naskah. Silakan baca catatan revisi di bawah, lakukan perbaikan, lalu ajukan kembali.',
      editorDesc:
        'Naskah dikembalikan kepada kontributor untuk diperbaiki sesuai catatan revisi yang diberikan.',
    },
    approved: {
      label: 'Disetujui Redaksi',
      badgeBg: '#ecfdf5',
      badgeColor: '#047857',
      badgeBorder: '#a7f3d0',
      icon: '✅',
      kontributorDesc:
        'Alhamdulillah! Naskah artikel Anda telah diverifikasi dan disetujui dewan redaksi untuk diterbitkan.',
      editorDesc:
        'Naskah telah disetujui dan memenuhi standar redaksi. Artikel ini siap untuk dipublikasikan.',
    },
  }

  const currentMeta = statusMeta[editorialStatus] || statusMeta.draft

  return (
    <div
      style={{
        padding: '1.25rem',
        borderRadius: '0.625rem',
        border: '1px solid var(--theme-elevation-200, #e5e7eb)',
        backgroundColor: 'var(--theme-elevation-50, #f9fafb)',
        marginBottom: '1.5rem',
        fontSize: '0.85rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
      }}
    >
      {/* 1. Header Dashboard Card */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '0.875rem',
          paddingBottom: '0.625rem',
          borderBottom: '1px solid var(--theme-elevation-150, #e5e7eb)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '1.1rem' }}>{isAdminKonten ? '🏛️' : '📰'}</span>
          <span
            style={{
              fontWeight: 700,
              fontSize: '0.875rem',
              color: 'var(--theme-elevation-900, #111827)',
            }}
          >
            {isAdminKonten ? 'Meja Redaksi & Verifikasi' : 'Status Verifikasi Naskah'}
          </span>
        </div>
        <span
          style={{
            fontSize: '0.7rem',
            fontWeight: 600,
            padding: '0.2rem 0.5rem',
            borderRadius: '0.375rem',
            backgroundColor: isAdminKonten
              ? 'var(--theme-primary-50, #eff6ff)'
              : 'var(--theme-elevation-200, #e5e7eb)',
            color: isAdminKonten
              ? 'var(--theme-primary-700, #1d4ed8)'
              : 'var(--theme-elevation-700, #4b5563)',
          }}
        >
          {isAdminKonten ? 'Akses Editor' : 'Penulis'}
        </span>
      </div>

      {/* 2. Visual Status Badge & Explanation */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.625rem',
          padding: '0.625rem 0.75rem',
          borderRadius: '0.5rem',
          backgroundColor: currentMeta.badgeBg,
          border: `1px solid ${currentMeta.badgeBorder}`,
          marginBottom: '0.875rem',
        }}
      >
        <span style={{ fontSize: '1.25rem', lineHeight: 1 }}>{currentMeta.icon}</span>
        <div>
          <div
            style={{
              fontWeight: 700,
              fontSize: '0.875rem',
              color: currentMeta.badgeColor,
            }}
          >
            {currentMeta.label}
          </div>
          <div
            style={{
              fontSize: '0.75rem',
              color: currentMeta.badgeColor,
              opacity: 0.9,
              marginTop: '0.15rem',
            }}
          >
            {isAdminKonten ? currentMeta.editorDesc : currentMeta.kontributorDesc}
          </div>
        </div>
      </div>

      {/* 3. Revision Notes Callout Box (Prominent Alert for Author and Editor) */}
      {revisionNotes && (
        <div
          style={{
            padding: '0.75rem 0.875rem',
            borderRadius: '0.5rem',
            backgroundColor: '#fffbeb',
            border: '1px solid #fde68a',
            color: '#92400e',
            marginBottom: '0.875rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontWeight: 700,
              fontSize: '0.775rem',
              marginBottom: '0.35rem',
              color: '#b45309',
            }}
          >
            <span>⚠️</span>
            <span>Catatan Revisi dari Redaksi:</span>
          </div>
          <div
            style={{
              fontSize: '0.8rem',
              lineHeight: 1.45,
              whiteSpace: 'pre-wrap',
              color: '#78350f',
            }}
          >
            {revisionNotes}
          </div>
        </div>
      )}

      {/* 4. CONTROLS: FOR ADMIN KONTEN / SUPER ADMIN (Horizontal Button Toggles) */}
      {isAdminKonten && (
        <div style={{ marginTop: '0.75rem' }}>
          <label
            style={{
              display: 'block',
              fontSize: '0.75rem',
              fontWeight: 600,
              color: 'var(--theme-elevation-700, #374151)',
              marginBottom: '0.5rem',
              textTransform: 'uppercase',
              letterSpacing: '0.03em',
            }}
          >
            Pilih Keputusan Redaksi:
          </label>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '0.4rem',
              marginBottom: '0.75rem',
            }}
          >
            {[
              { val: 'draft', label: '📝 Draf', activeBg: '#f3f4f6', activeColor: '#1f2937' },
              { val: 'submitted', label: '⏳ Tinjau', activeBg: '#dbeafe', activeColor: '#1e40af' },
              { val: 'revision_needed', label: '⚠️ Revisi', activeBg: '#ffedd5', activeColor: '#9a3412' },
              { val: 'approved', label: '✅ Setujui', activeBg: '#d1fae5', activeColor: '#065f46' },
            ].map((item) => {
              const isActive = editorialStatus === item.val
              return (
                <button
                  key={item.val}
                  type="button"
                  onClick={() => editorialStatusField?.setValue(item.val)}
                  style={{
                    padding: '0.45rem 0.5rem',
                    borderRadius: '0.375rem',
                    fontSize: '0.775rem',
                    fontWeight: isActive ? 700 : 500,
                    cursor: 'pointer',
                    border: isActive
                      ? `2px solid ${item.activeColor}`
                      : '1px solid var(--theme-elevation-300, #d1d5db)',
                    backgroundColor: isActive
                      ? item.activeBg
                      : 'var(--theme-elevation-0, #ffffff)',
                    color: isActive ? item.activeColor : 'var(--theme-elevation-700, #374151)',
                    transition: 'all 0.15s ease',
                    textAlign: 'center',
                  }}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          {/* Quick Notice for Editor depending on selection */}
          {editorialStatus === 'revision_needed' && (
            <div
              style={{
                fontSize: '0.725rem',
                color: '#c2410c',
                backgroundColor: '#fff7ed',
                padding: '0.4rem 0.6rem',
                borderRadius: '0.375rem',
                border: '1px solid #fed7aa',
                marginBottom: '0.5rem',
              }}
            >
              💡 <em>Tuliskan arahan perbaikan pada kolom Catatan Revisi di bawah.</em>
            </div>
          )}

          {editorialStatus === 'approved' && (
            <div
              style={{
                fontSize: '0.725rem',
                color: '#047857',
                backgroundColor: '#ecfdf5',
                padding: '0.4rem 0.6rem',
                borderRadius: '0.375rem',
                border: '1px solid #a7f3d0',
                marginBottom: '0.5rem',
              }}
            >
              🎉 <em>Artikel telah disetujui. Tekan Publish untuk menayangkannya ke publik.</em>
            </div>
          )}

          {/* Audit trail summary */}
          {reviewedAt && (
            <div
              style={{
                marginTop: '0.5rem',
                paddingTop: '0.5rem',
                borderTop: '1px dashed var(--theme-elevation-200, #e5e7eb)',
                fontSize: '0.7rem',
                color: 'var(--theme-elevation-500, #6b7280)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem',
              }}
            >
              <span>🕒 Terakhir diverifikasi:</span>
              <strong style={{ color: 'var(--theme-elevation-700, #374151)' }}>
                {formatDate(reviewedAt)}
              </strong>
            </div>
          )}
        </div>
      )}

      {/* 5. CONTROLS: FOR KONTRIBUTOR / PENULIS (Button Toggle / Interactive Action) */}
      {isKontributor && (
        <div style={{ marginTop: '0.75rem' }}>
          {/* Case A: Draft or Revision Needed -> Ready to submit */}
          {(editorialStatus === 'draft' || editorialStatus === 'revision_needed') && (
            <div>
              {submissionAction === 'submit' ? (
                <div>
                  <div
                    style={{
                      padding: '0.625rem 0.75rem',
                      borderRadius: '0.5rem',
                      backgroundColor: '#dbeafe',
                      border: '1px solid #93c5fd',
                      color: '#1e40af',
                      fontWeight: 600,
                      fontSize: '0.8rem',
                      textAlign: 'center',
                      marginBottom: '0.5rem',
                    }}
                  >
                    ✔️ Siap Diajukan ke Redaksi!
                    <div
                      style={{
                        fontWeight: 400,
                        fontSize: '0.725rem',
                        marginTop: '0.2rem',
                        color: '#1d4ed8',
                      }}
                    >
                      Klik tombol <strong>"Simpan Draf"</strong> di pojok kanan atas untuk mengirimkan
                      naskah.
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => submissionActionField?.setValue('draft')}
                    style={{
                      width: '100%',
                      padding: '0.45rem',
                      borderRadius: '0.375rem',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      border: '1px solid var(--theme-elevation-300, #d1d5db)',
                      backgroundColor: 'var(--theme-elevation-0, #ffffff)',
                      color: 'var(--theme-elevation-600, #4b5563)',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    ↩️ Batal Mengajukan (Tetap Draf Pribadi)
                  </button>
                </div>
              ) : (
                <div>
                  <button
                    type="button"
                    onClick={() => submissionActionField?.setValue('submit')}
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      borderRadius: '0.5rem',
                      fontSize: '0.825rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      border: 'none',
                      backgroundColor: '#2563eb',
                      color: '#ffffff',
                      boxShadow: '0 2px 4px rgba(37, 99, 235, 0.25)',
                      transition: 'all 0.15s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                    }}
                  >
                    <span>🚀</span>
                    <span>Ajukan Naskah ke Meja Redaksi</span>
                  </button>
                  <p
                    style={{
                      margin: '0.4rem 0 0 0',
                      fontSize: '0.725rem',
                      color: 'var(--theme-elevation-500, #6b7280)',
                      textAlign: 'center',
                      lineHeight: 1.35,
                    }}
                  >
                    Naskah Anda sudah siap ditinjau? Aktifkan tombol di atas lalu klik{' '}
                    <strong>"Simpan Draf"</strong>.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Case B: Already Submitted -> Option to withdraw */}
          {editorialStatus === 'submitted' && (
            <div>
              <div
                style={{
                  padding: '0.55rem 0.75rem',
                  borderRadius: '0.375rem',
                  backgroundColor: '#eff6ff',
                  border: '1px solid #bfdbfe',
                  color: '#1e40af',
                  fontSize: '0.75rem',
                  lineHeight: 1.4,
                  marginBottom: '0.5rem',
                }}
              >
                ℹ️ Naskah ini sedang menunggu verifikasi meja redaksi. Jika ada perbaikan darurat
                sebelum ditinjau, Anda dapat menarik kembali naskah ke draf.
              </div>
              {submissionAction === 'withdraw' ? (
                <div>
                  <div
                    style={{
                      padding: '0.5rem',
                      borderRadius: '0.375rem',
                      backgroundColor: '#fef2f2',
                      border: '1px solid #fecaca',
                      color: '#991b1b',
                      fontSize: '0.75rem',
                      textAlign: 'center',
                      marginBottom: '0.35rem',
                      fontWeight: 600,
                    }}
                  >
                    ⚠️ Penarikan Dikonfirmasi!
                    <div style={{ fontWeight: 400, fontSize: '0.7rem' }}>
                      Klik "Simpan Draf" untuk mengembalikan naskah ke draf pribadi.
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => submissionActionField?.setValue('draft')}
                    style={{
                      width: '100%',
                      padding: '0.4rem',
                      borderRadius: '0.375rem',
                      fontSize: '0.75rem',
                      cursor: 'pointer',
                      border: '1px solid var(--theme-elevation-300, #d1d5db)',
                      backgroundColor: 'var(--theme-elevation-0, #ffffff)',
                      color: 'var(--theme-elevation-600, #4b5563)',
                    }}
                  >
                    Batal Tarik (Tetap Ajukan)
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => submissionActionField?.setValue('withdraw')}
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    borderRadius: '0.375rem',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: '1px solid #fca5a5',
                    backgroundColor: '#fff1f2',
                    color: '#be123c',
                    transition: 'all 0.15s ease',
                  }}
                >
                  ↩️ Tarik Kembali Naskah ke Draf
                </button>
              )}
            </div>
          )}

          {/* Case C: Approved -> Celebration */}
          {editorialStatus === 'approved' && (
            <div
              style={{
                padding: '0.625rem 0.75rem',
                borderRadius: '0.5rem',
                backgroundColor: '#ecfdf5',
                border: '1px solid #a7f3d0',
                color: '#065f46',
                textAlign: 'center',
                fontSize: '0.775rem',
                lineHeight: 1.4,
              }}
            >
              ✨ <strong>Naskah Telah Disetujui!</strong>
              <div style={{ marginTop: '0.2rem', fontSize: '0.725rem' }}>
                Terima kasih atas karya tulisan Anda. Editor akan segera menjadwalkan penayangan
                artikel ini.
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
