"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, PenSquare, LayoutTemplate, Clock, Settings } from "lucide-react"

const navItems = [
  { href: "/dashboard", icon: <LayoutDashboard size={18} />, label: "Dashboard" },
  { href: "/prompt-builder", icon: <PenSquare size={18} />, label: "Prompt Builder" },
  { href: "/templates", icon: <LayoutTemplate size={18} />, label: "Templates" },
  { href: "/history", icon: <Clock size={18} />, label: "History" },
  { href: "/settings", icon: <Settings size={18} />, label: "Settings" },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 border-r bg-white h-full flex-shrink-0">
      <div>
        <Link href="/dashboard" className="p-6 flex items-center gap-2 font-bold text-xl">
          <div className="bg-slate-900 text-white p-1 rounded">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h6a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4H4v8"/><path d="M4 12V4"/></svg>
          </div>
          PromptStudio
        </Link>
        
        <nav className="px-4 space-y-1">
          {navItems.map((item) => (
            <NavItem
              key={item.href}
              {...item}
              active={pathname === item.href || (pathname === "/" && item.href === "/prompt-builder")}
            />
          ))}
        </nav>
      </div>
    </aside>
  )
}

function NavItem({ href, icon, label, active = false }: { href: string, icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${active ? "bg-indigo-50 text-indigo-600 font-medium" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`}>
      {icon}
      <span className="text-base">{label}</span>
    </Link>
  )
}
