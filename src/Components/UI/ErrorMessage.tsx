"use client"
import React from 'react'
import { Button } from '@mui/material'
import Link from 'next/link'

type ErrorVariant = 'error' | 'warning' | 'info' | 'success'

export interface ErrorMessageProps {
	 title: string
	 message?: React.ReactNode
	 variant?: ErrorVariant
	 className?: string
	 actionText?: string
	 actionHref?: string
	 onActionClick?: () => void
}

const VARIANT_STYLES: Record<ErrorVariant, { bg: string; text: string; border: string }> = {
	 error: { bg: '#FEE2E2', text: '#991B1B', border: '#FCA5A5' },
	 warning: { bg: '#FEF3C7', text: '#92400E', border: '#FCD34D' },
	 info: { bg: '#EFF6FF', text: '#1E3A8A', border: '#93C5FD' },
	 success: { bg: '#ECFDF5', text: '#065F46', border: '#6EE7B7' },
}

export default function ErrorMessage({
	 title,
	 message,
	 variant = 'error',
	 className,
	 actionText,
	 actionHref,
	 onActionClick,
}: ErrorMessageProps) {
	 const styles = VARIANT_STYLES[variant]

	 const Action = () => {
		 if (!actionText) return null
		 if (actionHref) {
			 return (
				 <Button
					 component={Link}
					 href={actionHref}
					 variant='contained'
					 sx={{
						 backgroundColor: '#202226',
						 '&:hover': { backgroundColor: '#303236' },
						 textTransform: 'none',
					 }}
				 >
					 <span className='text-white text-[14px] md:text-[16px]'>{actionText}</span>
				 </Button>
			 )
		 }
		 return (
			 <Button
				 onClick={onActionClick}
				 variant='contained'
				 sx={{
					 backgroundColor: '#202226',
					 '&:hover': { backgroundColor: '#303236' },
					 textTransform: 'none',
				 }}
			 >
				 <span className='text-white text-[14px] md:text-[16px]'>{actionText}</span>
			 </Button>
		 )
	 }

	 return (
		 <div
			 role='alert'
			 className={[
				 'w-full rounded-xl md:rounded-2xl p-4 md:p-6',
				 'flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4',
				 className || '',
			 ].join(' ')}
			 style={{
				 backgroundColor: styles.bg,
				 border: `1px solid ${styles.border}`,
			 }}
		 >
			 <div className='flex-1'>
				 <p className='font-bold text-base md:text-lg' style={{ color: styles.text }}>
					 {title}
				 </p>
				 {message && (
					 <div className='mt-1 text-sm md:text-base' style={{ color: styles.text }}>
						 {message}
					 </div>
				 )}
			 </div>
			 <div className='flex-shrink-0'>
				 <Action />
			 </div>
		 </div>
	 )
}


