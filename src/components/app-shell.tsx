export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full bg-[#fcfdfd] text-slate-900 font-sans">
      {children}
    </div>
  )
}
