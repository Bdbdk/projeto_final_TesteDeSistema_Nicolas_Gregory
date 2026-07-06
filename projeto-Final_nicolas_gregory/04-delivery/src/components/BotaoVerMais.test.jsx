import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BotaoVerMais } from './BotaoVerMais'

test('mostra e esconde o texto ao clicar', async () => {
  const user = userEvent.setup()
  render(<BotaoVerMais texto="Texto extra" />)
  
  expect(screen.queryByText('Texto extra')).not.toBeInTheDocument()
  
  await user.click(screen.getByText('Ver mais'))
  expect(screen.getByText('Texto extra')).toBeInTheDocument()
  expect(screen.getByText('Ver menos')).toBeInTheDocument()
  
  await user.click(screen.getByText('Ver menos'))
  expect(screen.queryByText('Texto extra')).not.toBeInTheDocument()
})
