import userEvent from '@testing-library/user-event'
import { render, screen } from '@testing-library/react'
import InlineCreateForm from './InlineCreateForm'
import { expect, it, vi } from 'vitest'

it('opens textarea on button click', async () => {
  const user = userEvent.setup()
  render(<InlineCreateForm buttonLabel="+ Добавить" placeholder="..." onSave={vi.fn()}/>)
  await user.click(screen.getByRole('button', { name: /добавить/i }))
  expect(screen.getByPlaceholderText('...')).toBeInTheDocument()
})