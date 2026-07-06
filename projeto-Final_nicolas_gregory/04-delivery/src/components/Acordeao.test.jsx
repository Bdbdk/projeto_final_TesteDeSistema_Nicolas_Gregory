import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Acordeao } from './Acordeao'

test('abre e fecha o acordeão', async () => {
  const user = userEvent.setup()
  render(<Acordeao titulo="Saiba mais" conteudo="Conteúdo detalhado" />)
  
  expect(screen.queryByText('Conteúdo detalhado')).not.toBeInTheDocument()
  
  await user.click(screen.getByText('Saiba mais'))
  expect(screen.getByText('Conteúdo detalhado')).toBeInTheDocument()
  
  await user.click(screen.getByText('Saiba mais'))
  expect(screen.queryByText('Conteúdo detalhado')).not.toBeInTheDocument()
})
