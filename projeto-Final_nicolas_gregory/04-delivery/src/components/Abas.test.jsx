import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Abas } from './Abas'

test('alterna entre descrição e avaliações', async () => {
  const user = userEvent.setup()
  render(<Abas descricao="Descrição do prato" avaliacoes="Delicioso!" />)
  
  expect(screen.getByText('Descrição do prato')).toBeInTheDocument()
  
  await user.click(screen.getByText('Avaliações'))
  expect(screen.getByText('Delicioso!')).toBeInTheDocument()
  
  await user.click(screen.getByText('Descrição'))
  expect(screen.getByText('Descrição do prato')).toBeInTheDocument()
})
