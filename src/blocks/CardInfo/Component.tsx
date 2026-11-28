import React from 'react'
import {
  GraduationCap,
  ShieldCheck,
  HeartHandshake,
  Heart,
  BookOpen,
  Building,
  Sparkles,
  Award,
  Users,
  Coins,
  Info,
  CheckCircle,
} from 'lucide-react'
import { cn } from '@/utilities/ui'

const ICON_MAP = {
  GraduationCap,
  ShieldCheck,
  HeartHandshake,
  Heart,
  BookOpen,
  Building,
  Sparkles,
  Award,
  Users,
  Coins,
  Info,
  CheckCircle,
}

const COLOR_CLASSES: Record<string, { bg: string; text: string; ring?: string }> = {
  emerald: {
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-600 dark:text-emerald-400',
  },
  primary: {
    bg: 'bg-primary/10',
    text: 'text-primary',
  },
  amber: {
    bg: 'bg-amber-500/10',
    text: 'text-amber-600 dark:text-amber-400',
  },
  blue: {
    bg: 'bg-blue-500/10',
    text: 'text-blue-600 dark:text-blue-400',
  },
  purple: {
    bg: 'bg-purple-500/10',
    text: 'text-purple-600 dark:text-purple-400',
  },
  rose: {
    bg: 'bg-rose-500/10',
    text: 'text-rose-600 dark:text-rose-400',
  },
}

export interface CardInfoItem {
  badgeType?: 'number' | 'icon' | 'dot' | null
  customNumber?: string | null
  icon?: keyof typeof ICON_MAP | string | null
  color?: 'emerald' | 'primary' | 'amber' | 'blue' | 'purple' | 'rose' | string | null
  title: string
  description: string
}

export interface CardInfoBlockProps {
  title?: string | null
  badge?: string | null
  icon?: keyof typeof ICON_MAP | string | null
  description?: string | null
  layoutStyle?: 'card' | 'grid' | null
  items?: CardInfoItem[] | null
  className?: string
  disableInnerContainer?: boolean
}

export const CardInfoBlockComponent: React.FC<CardInfoBlockProps> = ({
  title,
  badge,
  icon = 'GraduationCap',
  description,
  layoutStyle = 'grid',
  items = [],
  className,
  disableInnerContainer = false,
}) => {
  const HeaderIcon = (icon && ICON_MAP[icon as keyof typeof ICON_MAP]) || GraduationCap
  const isGrid = layoutStyle === 'grid'

  if (!items || items.length === 0) {
    return null
  }

  // ── 1. TAMPILAN GRID RESPONSIF ─────────────────────────────────────────────
  if (isGrid) {
    const gridContent = (
      <div className={cn('w-full', className)}>
        {(title || description) && (
          <div className="mb-6 sm:mb-8 space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 shadow-xs">
                <HeaderIcon className="w-5 h-5" />
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-foreground tracking-tight">
                {title || 'Info Cards'}
              </h3>
              {badge && (
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                  {badge}
                </span>
              )}
            </div>
            {description && (
              <p className="text-xs sm:text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed">
                {description}
              </p>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => {
            const itemColor = COLOR_CLASSES[item.color || 'emerald'] || COLOR_CLASSES.emerald
            const ItemIcon =
              (item.icon && ICON_MAP[item.icon as keyof typeof ICON_MAP]) || GraduationCap
            const marker = item.customNumber || String(idx + 1)

            return (
              <div
                key={idx}
                className="p-6 sm:p-7 md:p-8 rounded-2xl bg-gradient-to-br from-card to-muted/40 border border-border/80 shadow-sm space-y-4 flex flex-col justify-between hover:border-primary/40 hover:shadow-md transition-all duration-200"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center gap-3">
                    {item.badgeType === 'dot' ? (
                      <span className={cn('w-3 h-3 rounded-full flex-shrink-0', itemColor.bg)} />
                    ) : item.badgeType === 'icon' ? (
                      <div
                        className={cn(
                          'w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-xs',
                          itemColor.bg,
                          itemColor.text,
                        )}
                      >
                        <ItemIcon className="w-4.5 h-4.5" />
                      </div>
                    ) : (
                      <div
                        className={cn(
                          'w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs sm:text-sm flex-shrink-0 shadow-xs',
                          itemColor.bg,
                          itemColor.text,
                        )}
                      >
                        {marker}
                      </div>
                    )}
                    <h4 className="font-bold text-foreground text-sm sm:text-base leading-snug">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )

    if (!disableInnerContainer) {
      return <div className="container mx-auto px-4 sm:px-6 lg:px-8">{gridContent}</div>
    }

    return gridContent
  }

  // ── 2. TAMPILAN CARD COMPACT (UNTUK SIDEBAR ATAU KARTU TERFOKUS) ───────────
  const cardContent = (
    <div
      className={cn(
        'p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-card to-muted/40 border border-border/80 shadow-sm space-y-5 hover:border-primary/40 transition-colors',
        !disableInnerContainer && 'max-w-4xl mx-auto',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 shadow-xs">
            <HeaderIcon className="w-4.5 h-4.5" />
          </div>
          <h3 className="text-sm sm:text-base md:text-lg font-bold text-foreground">
            {title || 'Info Cards'}
          </h3>
        </div>
        {badge && (
          <span className="text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
            {badge}
          </span>
        )}
      </div>

      {description && (
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed -mt-1.5">
          {description}
        </p>
      )}

      <div className="space-y-3.5 text-xs sm:text-sm pt-1">
        {items.map((item, idx) => {
          const itemColor = COLOR_CLASSES[item.color || 'emerald'] || COLOR_CLASSES.emerald
          const ItemIcon =
            (item.icon && ICON_MAP[item.icon as keyof typeof ICON_MAP]) || GraduationCap
          const marker = item.customNumber || String(idx + 1)

          return (
            <div
              key={idx}
              className="flex gap-3.5 items-start p-3 sm:p-3.5 rounded-xl hover:bg-muted/50 transition-colors"
            >
              {item.badgeType === 'dot' ? (
                <span className={cn('w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0', itemColor.bg)} />
              ) : item.badgeType === 'icon' ? (
                <div
                  className={cn(
                    'w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 shadow-xs',
                    itemColor.bg,
                    itemColor.text,
                  )}
                >
                  <ItemIcon className="w-4 h-4" />
                </div>
              ) : (
                <div
                  className={cn(
                    'w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5 shadow-xs',
                    itemColor.bg,
                    itemColor.text,
                  )}
                >
                  {marker}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-foreground text-sm sm:text-base leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-1">
                  {item.description}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )

  if (!disableInnerContainer) {
    return <div className="container mx-auto px-4 sm:px-6 lg:px-8">{cardContent}</div>
  }

  return cardContent
}
