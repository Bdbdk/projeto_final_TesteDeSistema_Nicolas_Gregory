import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MenuCompartilhar } from './MenuCompartilhar'

test('abre e fecha o menu de compartilhar', async () => {
  const user = userEvent.setup()
  render(<MenuCompartilhar />)
  
  expect(screen.queryByText('Copiar link')).not.toBeInTheDocument()
  
  await user.click(screen.getByText('Compartilhar'))
  expect(screen.getByText('Copiar link')).toBeInTheDocument()
  expect(screen.getByText('WhatsApp')).toBeInTheDocument()
  expect(screen.getByText('E-mail')).toBeInTheDocument()
  
  await user.click(screen.getByText('Compartilhar'))
  expect(screen.queryByText('Copiar link')).not.toBeInTheDocument()
})
