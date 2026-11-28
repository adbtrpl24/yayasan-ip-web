'use client'

import React, { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

import { cn } from '@/utilities/ui'

export interface FAQItem {
  question?: string | null
  answer?: string | null
}

export interface FAQBlockProps {
  heading?: string | null
  description?: string | null
  items?: FAQItem[] | null
  className?: string
}

export const FAQBlockComponent: React.FC<FAQBlockProps> = ({
  heading,
  description,
  items = [],
  className,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const validItems = (items || []).filter((item) => item?.question && item?.answer)

  if (validItems.length === 0) {
    return null
  }

  return (
    <section className={cn('container mx-auto px-4 sm:px-6 lg:px-8', className)}>
      <div className="space-y-4">
        <div className="space-y-2 mb-2">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-primary" />
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-foreground tracking-tight">
              {heading || 'Pertanyaan Umum (FAQ)'}
            </h2>
          </div>
          {description && (
            <p className="text-xs sm:text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed">
              {description}
            </p>
          )}
        </div>

        <div className="space-y-2.5">
          {validItems.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={idx}
                className="rounded-xl border border-border/80 bg-card overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full p-4 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-foreground hover:bg-muted/30 transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={cn(
                      'w-4 h-4 text-muted-foreground flex-shrink-0 transition-transform duration-200',
                      isOpen && 'rotate-180 text-primary',
                    )}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-border/40 pt-3 animate-in fade-in-50 whitespace-pre-line">
                    {faq.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
