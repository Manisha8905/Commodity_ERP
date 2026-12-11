import { useEffect, useMemo, useState } from 'react'
import { NavLink, Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Package,
  Scale,
  UserCircle,
  Receipt,
  Building2,
  Clock,
  Landmark,
  Contact,
  TrendingUp,
  FileText,
  Wheat,
  ShieldCheck,
  Users,
  Shield,
  User,
  LogOut,
  Menu,
  X,
} from 'lucide-react'
import { useSelectedCompany } from '../context/SelectedCompanyContext'
import { useActiveUser } from '../context/UserContext'

const nav = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { section: 'Masters' },
  { to: '/masters/commodities', label: 'Commodities', icon: Wheat },
  { to: '/masters/units', label: 'Weightment', icon: Scale },
  { to: '/masters/brokers', label: 'Brokers', icon: UserCircle },
  { to: '/masters/taxes', label: 'Tax', icon: Receipt },
  { to: '/masters/parties', label: 'Parties', icon: Building2 },
  { to: '/masters/companies', label: 'Company', icon: Landmark },
  { to: '/masters/contacts', label: 'Contacts', icon: Contact },
  { to: '/masters/payment-terms', label: 'Payment Terms', icon: Clock },
  { to: '/masters/rates', label: 'Billing Rate', icon: TrendingUp },
  { section: 'Transactions' },
  { to: '/contracts', label: 'Contracts', icon: FileText },
  { to: '/billing', label: 'Bills', icon: Receipt },
  { section: 'Governance' },
  { to: '/approvals', label: 'Approvals', icon: ShieldCheck },
  { to: '/users', label: 'User Management', icon: Users, adminOnly: true },
]

export function Layout() {
  const navigate = useNavigate()
  const location = useLocation()
  const { company, loading: companyLoading } = useSelectedCompany()
  const { currentUser, logout } = useActiveUser()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname])

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  const filteredNav = useMemo(() => {
    return nav.filter((item) => {
      if ('adminOnly' in item && item.adminOnly && currentUser?.role !== 'ADMIN') {
        return false
      }
      return true
    })
  }, [currentUser?.role])

  return (
    <div className="flex min-h-screen w-full">
      {/* Mobile backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-60 max-w-[85vw] flex-col bg-sidebar text-slate-300 transition-transform duration-200 ease-out lg:z-40 lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="border-b border-slate-700/50 px-4 py-3.5">
                    <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white shadow-sm">
                <Package size={20} />
              </div>
              <div>
                <div className="text-sm font-bold tracking-wide text-white">TRADESWIFT</div>
                <div className="text-[11px] text-slate-300">Commodity ERP</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-sidebar-hover hover:text-white lg:hidden"
              aria-label="Close navigation menu"
            >
              <X size={20} />
            </button>
          </div>
        </div>
        <nav className="flex-1 space-y-0.5 overflow-y-auto px-2.5 py-2.5">
          {filteredNav.map((item, i) =>
            'section' in item ? (
              <div
                key={i}
                className="px-3 pb-1 pt-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400"
              >
                {item.section}
              </div>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-brand-600/20 text-brand-100 shadow-[inset_3px_0_0_#f59e0b]'
                      : 'text-slate-300 hover:bg-sidebar-hover hover:text-white'
                  }`
                }
              >
                <item.icon size={16} />
                {item.label}
              </NavLink>
            ),
          )}
        </nav>
        <div className="border-t border-slate-700/50 p-2.5 space-y-1.5">
          <button
            type="button"
            onClick={handleLogout}
            title="Sign out of Tradeswift ERP"
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium text-slate-300 hover:bg-rose-950/40 hover:text-rose-300 transition-colors"
          >
            <LogOut size={16} className="text-rose-400" />
            <span>Logout</span>
          </button>
          <div className="px-3 text-[10px] text-slate-400">
            Jaipur, Rajasthan · Physical Trading
          </div>
        </div>
      </aside>

      <main className="flex min-h-screen w-full min-w-0 max-w-full flex-1 flex-col overflow-x-hidden lg:ml-60">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 px-4 py-2.5 backdrop-blur sm:px-6 print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50 hover:text-slate-900 lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu size={20} />
              </button>
              <div className="min-w-0">
                <h1 className="truncate text-base font-semibold leading-6 text-slate-900 sm:text-lg">
                  Tradeswift ERP
                </h1>
                <p className="hidden text-xs text-slate-500 sm:block">
                  Physical commodity trading management
                </p>
              </div>
            </div>
            <div className="flex w-full min-w-0 flex-wrap items-center justify-end gap-2 sm:w-auto sm:gap-3">
              {/* Active User Switcher / Profile Badge */}
              <div className="flex min-w-0 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 shadow-xs sm:gap-2.5 sm:px-3.5">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-700 sm:h-8 sm:w-8">
                  {currentUser?.role === 'ADMIN' ? (
                    <Shield size={15} className="text-indigo-600" />
                  ) : (
                    <User size={15} className="text-slate-600" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate max-w-[100px] sm:max-w-none text-xs font-bold text-slate-800">
                      {currentUser?.full_name || 'Active User'}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.2 text-[10px] font-bold ${
                        currentUser?.role === 'ADMIN'
                          ? 'bg-indigo-100 text-indigo-800 border border-indigo-200'
                          : 'bg-amber-100 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {currentUser?.role || 'USER'}
                    </span>
                  </div>
                  <div
                    className="hidden sm:block text-[11px] text-slate-500 font-medium truncate max-w-[170px]"
                    title={currentUser?.email || currentUser?.username}
                  >
                    {currentUser?.email || currentUser?.username}
                  </div>
                </div>
              </div>

              {/* Working Company */}
              <div className="min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-right shadow-xs sm:px-4">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Working Company
                </div>
                {companyLoading ? (
                  <div className="text-xs text-slate-400">Loading…</div>
                ) : company ? (
                  <div className="truncate max-w-[140px] sm:max-w-[200px] text-xs font-semibold text-slate-800">
                    {company.name}
                  </div>
                ) : (
                  <Link
                    to="/masters/companies"
                    className="text-xs font-medium text-brand-600 hover:underline"
                  >
                    Select a company
                  </Link>
                )}
              </div>
            </div>
          </div>
        </header>
        <div className="flex-1 p-4 sm:p-6 min-w-0 max-w-full overflow-x-hidden">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
