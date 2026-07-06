import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SeletorQuantidade } from './SeletorQuantidade'

test('aumenta e diminui a quantidade', async () => {
  const user = userEvent.setup()
  render(<SeletorQuantidade />)
  
  expect(screen.getByText('Quantidade: 1')).toBeInTheDocument()
  
  await user.click(screen.getByLabelText('Aumentar quantidade'))
  expect(screen.getByText('Quantidade: 2')).toBeInTheDocument()
  
  await user.click(screen.getByLabelText('Diminuir quantidade'))
  expect(screen.getByText('Quantidade: 1')).toBeInTheDocument()
})

test('não diminui abaixo de 1', async () => {
  const user = userEvent.setup()
  render(<SeletorQuantidade />)
  
  await user.click(screen.getByLabelText('Diminuir quantidade'))
  expect(screen.getByText('Quantidade: 1')).toBeInTheDocument()
})
