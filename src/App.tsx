import { useMemo, useState } from 'react'
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type FilterFn,
} from '@tanstack/react-table'
import {
  Activity, ArrowDown, ArrowDownUp, ArrowUp, Building2, ChevronDown, ChevronLeft,
  ChevronRight, CircleHelp, ContactRound, Download, FileBarChart2, FileUp, Handshake,
  LayoutDashboard, Menu, MoreHorizontal, Plus, Search, Settings2, ShieldCheck,
  UsersRound, X,
} from 'lucide-react'
import { Toaster, toast } from 'sonner'
import { useAppDispatch, useAppSelector } from './app/hooks'
import { AccountForm } from './components/accounts/AccountForm'
import { selectAccounts, selectActiveAccounts, selectInactiveAccounts } from './features/accounts/accountsSelectors'
import { addAccount, deleteAccount, updateAccount } from './features/accounts/accountsSlice'
import type { Account } from './features/accounts/accountTypes'
import { exportAccountsToExcel } from './lib/exportExcel'
import { filterAccounts } from './lib/accountSearch'
import type { AccountFormValues } from './lib/validation'

const pageSize = 10

const searchFilter: FilterFn<Account> = (row, _columnId, value) =>
  filterAccounts([row.original], String(value ?? '')).length > 0

function App() {
  return (
    <>
      <AccountsDashboard />
      <Toaster closeButton position="top-right" richColors />
    </>
  )
}

function AccountsDashboard() {
  const dispatch = useAppDispatch()
  const accounts = useAppSelector(selectAccounts)
  const activeCount = useAppSelector(selectActiveAccounts)
  const inactiveCount = useAppSelector(selectInactiveAccounts)
  const [query, setQuery] = useState('')
  const [sorting, setSorting] = useState<{ id: string; desc: boolean }[]>([])
  const [formAccount, setFormAccount] = useState<Account | null | undefined>(undefined)
  const [deleteTarget, setDeleteTarget] = useState<Account | null>(null)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const columns = useMemo<ColumnDef<Account>[]>(() => {
    const sortableHeader = (title: string) => ({ column }: { column: import('@tanstack/react-table').Column<Account> }) => {
      const sorted = column.getIsSorted()
      return (
        <button className="sort-button" onClick={column.getToggleSortingHandler()} type="button">
          {title}
          <span className="sort-icon" aria-hidden="true">
            {sorted === 'asc' ? <ArrowUp size={13} /> : sorted === 'desc' ? <ArrowDown size={13} /> : <ArrowDownUp size={13} />}
          </span>
        </button>
      )
    }

    return [
      {
        accessorKey: 'name',
        header: sortableHeader('Account name'),
        cell: ({ row }) => <span className="account-name-cell">{row.original.name}</span>,
      },
      { accessorKey: 'email', header: sortableHeader('Email'), cell: ({ getValue }) => <span className="truncate-cell" title={String(getValue())}>{String(getValue())}</span> },
      { accessorKey: 'phone', header: sortableHeader('Phone no.') },
      { accessorKey: 'website', header: sortableHeader('Website'), cell: ({ getValue }) => <span className="website-cell" title={String(getValue())}>{String(getValue())}</span> },
      { accessorKey: 'industry', header: sortableHeader('Industry') },
      {
        accessorKey: 'status',
        header: sortableHeader('Account status'),
        cell: ({ getValue }) => {
          const status = getValue<Account['status']>()
          return <span className={`status-badge ${status.toLowerCase()}`}><i />{status}</span>
        },
      },
      { accessorKey: 'remark', header: sortableHeader('Remark'), cell: ({ getValue }) => <span className="truncate-cell remark-cell" title={String(getValue())}>{String(getValue())}</span> },
      {
        id: 'actions',
        header: () => <span className="actions-heading">Actions</span>,
        enableSorting: false,
        cell: ({ row }) => (
          <details className="row-actions">
            <summary aria-label={`Actions for ${row.original.name}`} role="button"><MoreHorizontal size={19} /></summary>
            <div className="action-menu">
              <button onClick={() => setFormAccount(row.original)} type="button">Edit account</button>
              <button className="delete-action" onClick={() => setDeleteTarget(row.original)} type="button">Delete account</button>
            </div>
          </details>
        ),
      },
    ]
  }, [])

  const table = useReactTable({
    data: accounts,
    columns,
    state: { globalFilter: query, sorting },
    onGlobalFilterChange: (value) => setQuery(String(value ?? '')),
    onSortingChange: setSorting,
    globalFilterFn: searchFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageIndex: 0, pageSize } },
    enableSortingRemoval: true,
  })

  const filteredCount = table.getFilteredRowModel().rows.length
  const pageIndex = table.getState().pagination.pageIndex
  const pageCount = Math.max(1, table.getPageCount())
  const firstEntry = filteredCount === 0 ? 0 : pageIndex * pageSize + 1
  const lastEntry = Math.min((pageIndex + 1) * pageSize, filteredCount)
  const currentPageRows = table.getRowModel().rows
  const pageNumbers = Array.from({ length: pageCount }, (_, index) => index)

  const saveAccount = (values: AccountFormValues) => {
    if (formAccount) {
      dispatch(updateAccount({ ...values, id: formAccount.id }))
      toast.success('Account changes saved')
    } else {
      const id = globalThis.crypto?.randomUUID?.() ?? `account-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
      dispatch(addAccount({ ...values, id }))
      table.setPageIndex(0)
      toast.success('Account created successfully')
    }
    setFormAccount(undefined)
  }

  const removeAccount = () => {
    if (!deleteTarget) return
    dispatch(deleteAccount(deleteTarget.id))
    toast.success(`${deleteTarget.name} was deleted`)
    setDeleteTarget(null)
  }

  const handleExport = async () => {
    try {
      const exportedCount = await exportAccountsToExcel(accounts, query)
      if (exportedCount === 0) {
        toast.info('There are no matching accounts to export')
        return
      }
      toast.success(`Exported ${exportedCount} account${exportedCount === 1 ? '' : 's'} to Excel`)
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unexpected export error'
      toast.error(`Could not export accounts: ${message}`)
    }
  }

  const openAddForm = () => setFormAccount(null)

  return (
    <div className="app-shell">
      {mobileNavOpen && <button aria-label="Close navigation" className="mobile-scrim" onClick={() => setMobileNavOpen(false)} />}
      <aside className={`sidebar ${mobileNavOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Activity size={19} strokeWidth={2.8} /></div>
          <span>actify<span className="brand-business">business</span></span>
          <button aria-label="Close navigation" className="icon-button sidebar-close" onClick={() => setMobileNavOpen(false)}><X size={18} /></button>
        </div>
        <div className="workspace-switcher">
          <div className="workspace-avatar">A</div>
          <div className="workspace-copy"><strong>Actify workspace</strong><span>Business plan</span></div>
          <ChevronDown size={15} />
        </div>
        <p className="nav-caption">WORKSPACE</p>
        <nav aria-label="Main navigation" className="main-nav">
          <NavItem icon={<LayoutDashboard size={18} />} label="Dashboard" />
          <NavItem active icon={<Building2 size={18} />} label="Accounts" />
          <NavItem icon={<FileBarChart2 size={18} />} label="Account reports" />
          <NavItem icon={<FileUp size={18} />} label="Account upload" />
          <div className="nav-divider" />
          <p className="nav-caption nav-caption-secondary">RELATIONSHIPS</p>
          <NavItem icon={<ContactRound size={18} />} label="Contacts" />
          <NavItem icon={<UsersRound size={18} />} label="Leads" />
          <NavItem icon={<Handshake size={18} />} label="Deals" />
          <NavItem icon={<CircleHelp size={18} />} label="Feedback" />
        </nav>
        <div className="sidebar-bottom">
          <button className="help-card" type="button">
            <div className="help-icon"><CircleHelp size={17} /></div>
            <span><strong>Need a hand?</strong><small>Visit our help center</small></span>
            <ChevronRight size={15} />
          </button>
          <div className="user-profile">
            <div className="profile-avatar">JD</div>
            <span><strong>Jordan Davis</strong><small>Workspace admin</small></span>
            <Settings2 size={17} />
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button aria-label="Open navigation" className="icon-button mobile-menu" onClick={() => setMobileNavOpen(true)}><Menu size={21} /></button>
          <div className="breadcrumbs"><span>Home</span><ChevronRight size={14} /><strong>Accounts</strong></div>
          <div className="topbar-right">
            <span className="secure-label"><ShieldCheck size={15} /> All systems operational</span>
            <div className="topbar-avatar">JD</div>
          </div>
        </header>

        <div className="page-content">
          <section className="page-heading">
            <div>
              <p className="eyebrow">CUSTOMER RELATIONSHIP MANAGEMENT</p>
              <h1>Account management</h1>
              <p className="page-subtitle">Manage your business relationships and keep every account moving forward.</p>
            </div>
            <button className="button button-primary add-account-button" onClick={openAddForm} type="button">
              <Plus size={18} /> Add account
            </button>
          </section>

          <section aria-label="Account overview" className="stats-grid">
            <StatCard accent="blue" icon={<Building2 size={18} />} label="Total accounts" value={accounts.length} note="Across all industries" />
            <StatCard accent="green" icon={<Activity size={18} />} label="Active accounts" value={activeCount} note="Currently engaged" />
            <StatCard accent="amber" icon={<UsersRound size={18} />} label="Inactive accounts" value={inactiveCount} note="Not currently engaged" />
            <StatCard accent="violet" icon={<Search size={18} />} label="Filtered results" value={filteredCount} note={query ? 'Matching your search' : 'Showing all accounts'} />
          </section>

          <section aria-labelledby="accounts-title" className="table-card">
            <div className="table-card-heading">
              <div>
                <h2 id="accounts-title">All accounts <span className="count-pill">{accounts.length}</span></h2>
                <p>View and manage your organization's accounts.</p>
              </div>
              <button className="button button-secondary export-button" onClick={handleExport} type="button">
                <Download size={16} /> Export Excel
              </button>
            </div>

            <div className="table-toolbar">
              <label className="search-field">
                <Search aria-hidden="true" size={17} />
                <input
                  aria-label="Search all accounts"
                  onChange={(event) => {
                    setQuery(event.target.value)
                    table.setPageIndex(0)
                  }}
                  placeholder="Search accounts..."
                  type="search"
                  value={query}
                />
                {query && <button aria-label="Clear search" className="clear-search" onClick={() => { setQuery(''); table.setPageIndex(0) }} type="button"><X size={15} /></button>}
              </label>
              <div className="toolbar-note"><span className="live-dot" /> Live data</div>
            </div>

            <div aria-label="Account records; horizontally scroll to view all columns" className="table-scroll" role="region" tabIndex={0}>
              <table className="accounts-table">
                <thead>
                  {table.getHeaderGroups().map((headerGroup) => (
                    <tr key={headerGroup.id}>
                      {headerGroup.headers.map((header) => (
                        <th key={header.id} scope="col">
                          {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                        </th>
                      ))}
                    </tr>
                  ))}
                </thead>
                <tbody>
                  {currentPageRows.length ? currentPageRows.map((row) => (
                    <tr key={row.id}>
                      {row.getVisibleCells().map((cell) => <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>)}
                    </tr>
                  )) : (
                    <tr>
                      <td className="empty-table-cell" colSpan={columns.length}>
                        <div className="empty-state">
                          <div className="empty-icon"><Search size={21} /></div>
                          <strong>No accounts found</strong>
                          <span>{query ? `No results for “${query}”. Try a different search.` : 'Add an account to see it listed here.'}</span>
                          {query && <button className="text-button" onClick={() => { setQuery(''); table.setPageIndex(0) }} type="button">Clear search</button>}
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="table-footer">
              <p>Showing <strong>{firstEntry}–{lastEntry}</strong> of <strong>{filteredCount}</strong> {filteredCount === 1 ? 'account' : 'accounts'}</p>
              <nav aria-label="Account table pagination" className="pagination">
                <button aria-label="Previous page" className="page-arrow" disabled={!table.getCanPreviousPage()} onClick={() => table.previousPage()} type="button"><ChevronLeft size={17} /><span>Previous</span></button>
                <div className="page-numbers">
                  {pageNumbers.map((page) => (
                    <button
                      aria-current={pageIndex === page ? 'page' : undefined}
                      aria-label={`Page ${page + 1}`}
                      className={`page-number${pageIndex === page ? ' selected' : ''}`}
                      key={page}
                      onClick={() => table.setPageIndex(page)}
                      type="button"
                    >{page + 1}</button>
                  ))}
                </div>
                <button aria-label="Next page" className="page-arrow" disabled={!table.getCanNextPage()} onClick={() => table.nextPage()} type="button"><span>Next</span><ChevronRight size={17} /></button>
              </nav>
            </div>
          </section>
          <footer className="page-footer"><span>© {new Date().getFullYear()} Actify Business</span><span>Made for better business relationships</span></footer>
        </div>
      </main>

      {formAccount !== undefined && (
        <AccountForm account={formAccount ?? undefined} onClose={() => setFormAccount(undefined)} onSave={saveAccount} />
      )}
      {deleteTarget && (
        <div className="modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setDeleteTarget(null)
        }}>
          <section aria-labelledby="delete-title" aria-modal="true" className="confirm-dialog" role="alertdialog">
            <div className="confirm-icon"><X size={20} /></div>
            <h2 id="delete-title">Delete this account?</h2>
            <p><strong>{deleteTarget.name}</strong> will be permanently removed from your account list. This action cannot be undone.</p>
            <div className="dialog-actions">
              <button className="button button-secondary" onClick={() => setDeleteTarget(null)} type="button">Cancel</button>
              <button className="button button-danger" onClick={removeAccount} type="button">Delete account</button>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <button aria-current={active ? 'page' : undefined} aria-label={active ? label : `${label}, coming soon`} className={`nav-item${active ? ' active' : ''}`} disabled={!active} title={active ? undefined : 'Coming soon'}>
      {icon}<span>{label}</span>{!active && <small className="soon-label">Soon</small>}
    </button>
  )
}

function StatCard({ accent, icon, label, note, value }: { accent: string; icon: React.ReactNode; label: string; note: string; value: number }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${accent}`}>{icon}</div>
      <div className="stat-copy"><span>{label}</span><strong>{value}</strong><small>{note}</small></div>
    </article>
  )
}

export default App
