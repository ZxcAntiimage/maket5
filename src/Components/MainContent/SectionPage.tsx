'use client'
import React from 'react'
import { useAppDispatch } from '@/store/hooks/hooks'
import { setCurrentPage, Page } from '@/store/slices/navigationSlice'
import MainContent from './MainContent'

export default function SectionPage({ section }: { section: Page }) {
	 const dispatch = useAppDispatch()
	 React.useEffect(() => {
		 dispatch(setCurrentPage(section))
	 }, [dispatch, section])
	 return <MainContent />
}


