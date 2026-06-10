'use client';

import React from 'react'
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Show, SignInButton, SignUpButton, UserButton, useUser } from "@clerk/nextjs";

const navItems = [
  { label: "Library", to: "/" },
  { label: "Add New", to: "/books/new" },
]

const Navbar = () => {
  const pathName = usePathname()
  const { user } = useUser();

  return (
    <header className="w-full fixed z-50 bg-(--bg-primary)">
      <div className="wrapper navbar-height py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.png" alt="Logo" width={42} height={26} />
          <span className="logo-text">Lib.Ai</span>
        </Link>

        <nav className="flex items-center gap-7.5 w-fit">
          {navItems.map(({ label, to }) => {
            const isActive = pathName === to || (to !== "/" && pathName.startsWith(to))
            return (
              <Link key={label} href={to}
                className={cn('nav-link-base', isActive ? 'nav-link-active' : 'text-black hover:opacity-70')}>
                {label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Show when="signed-out">
            <SignInButton mode='modal'>
              <button className="nav-user-base cursor-pointer">Sign In</button>
            </SignInButton>
            <SignUpButton mode='modal'>
              <button className="btn-primary cursor-pointer">Sign Up</button>
            </SignUpButton>
          </Show>
          <Show when="signed-in">
            <div className='nav-user-link'>
              <UserButton />
              {user ?. firstName && (
                <Link href="/subscriptions" className="nav-user-name">{user.firstName}</Link>
              )}
            </div>
          </Show>
        </div>
      </div>
    </header>
  )
}

export default Navbar
