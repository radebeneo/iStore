'use client'
import { CMSLink } from '@/components/Link'
import { Cart } from '@/components/Cart'
import { OpenCartButton } from '@/components/Cart/OpenCart'
import Link from 'next/link'
import React, { Suspense } from 'react'

import { MobileMenu } from './MobileMenu'
import type { Header } from 'src/payload-types'
import HeaderComponent from './HeaderComponent'

import { LogoIcon } from '@/components/icons/logo'
import { usePathname } from 'next/navigation'
import { cn } from '@/utilities/cn'


type Props = {
  header: Header
}

export function HeaderClient({ header }: Props) {

  const menu = header.navItems || []
  const pathname = usePathname()

  return (
    <>
      <HeaderComponent header={header}/>
    </>
  )
}

//
// <div className="block flex-none md:hidden">
//   <Suspense fallback={null}>
//     <MobileMenu menu={menu} />
//   </Suspense>
// </div>