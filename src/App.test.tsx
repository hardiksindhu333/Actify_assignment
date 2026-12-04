import { Provider } from 'react-redux'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'
import { makeStore } from './app/store'

function renderDashboard() {
  return render(<Provider store={makeStore()}><App /></Provider>)
}

afterEach(cleanup)

describe('account dashboard', () => {
  it('renders ten rows and paginates through the full list', () => {
    renderDashboard()
    const rows = screen.getAllByRole('row')
    expect(rows).toHaveLength(11)
    expect(screen.getByText('1–10')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Next page' }))
    expect(screen.getAllByRole('row')).toHaveLength(11)
    expect(screen.getByText('11–20')).toBeInTheDocument()
  })

  it('searches across accounts beyond the current page and resets pagination', () => {
    renderDashboard()
    fireEvent.click(screen.getByRole('button', { name: 'Next page' }))
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search all accounts' }), { target: { value: 'terranova' } })

    expect(screen.getByText('TerraNova Energy')).toBeInTheDocument()
    expect(screen.getByText('1–1')).toBeInTheDocument()
    expect(screen.getAllByRole('row')).toHaveLength(2)
  })

  it('supports ascending and descending sorting', () => {
    renderDashboard()
    const header = screen.getByRole('button', { name: /account name/i })
    fireEvent.click(header)
    expect(within(screen.getAllByRole('row')[1]!).getAllByRole('cell')[0]).toHaveTextContent('Alloy & Assembly')
    fireEvent.click(header)
    expect(within(screen.getAllByRole('row')[1]!).getAllByRole('cell')[0]).toHaveTextContent('Westward Strategy')
  })

  it('shows inline validation and adds an account to the table', async () => {
    renderDashboard()
    fireEvent.click(screen.getByRole('button', { name: 'Add account' }))
    fireEvent.click(screen.getByRole('button', { name: 'Create account' }))
    expect(await screen.findByText('Enter at least 2 characters')).toBeInTheDocument()
    expect(screen.getByText('Enter a valid email address')).toBeInTheDocument()

    fireEvent.change(screen.getByLabelText(/Account name/), { target: { value: 'New Example Co' } })
    fireEvent.change(screen.getByLabelText(/Email address/), { target: { value: 'team@new.example' } })
    fireEvent.change(screen.getByLabelText(/Phone number/), { target: { value: '+1 202 555 0199' } })
    fireEvent.click(screen.getByRole('button', { name: 'Create account' }))

    expect(await screen.findByText('New Example Co')).toBeInTheDocument()
  })

  it('edits and deletes accounts through the row action menu', async () => {
    renderDashboard()
    const accountRow = screen.getByRole('row', { name: /Northstar Digital/ })
    fireEvent.click(within(accountRow).getByRole('button', { name: 'Actions for Northstar Digital' }))
    fireEvent.click(within(accountRow).getByRole('button', { name: 'Edit account' }))
    fireEvent.change(screen.getByLabelText(/Account name/), { target: { value: 'Northstar Updated' } })
    fireEvent.click(screen.getByRole('button', { name: 'Save changes' }))
    expect(await screen.findByText('Northstar Updated')).toBeInTheDocument()

    const updatedRow = screen.getByRole('row', { name: /Northstar Updated/ })
    fireEvent.click(within(updatedRow).getByRole('button', { name: 'Actions for Northstar Updated' }))
    fireEvent.click(within(updatedRow).getByRole('button', { name: 'Delete account' }))
    const confirmation = screen.getByRole('alertdialog')
    fireEvent.click(within(confirmation).getByRole('button', { name: 'Delete account' }))
    expect(screen.queryByText('Northstar Updated')).not.toBeInTheDocument()
  })
})
