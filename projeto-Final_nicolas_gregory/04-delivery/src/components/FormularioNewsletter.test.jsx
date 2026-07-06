import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FormularioNewsletter } from './FormularioNewsletter'

test('chama onInscrever com o email digitado ao submeter', async () => {
  const user = userEvent.setup()
  const mock = jest.fn()
  render(<FormularioNewsletter onInscrever={mock} />)
  
  const input = screen.getByLabelText('E-mail')
  await user.type(input, 'chef@email.com')
  await user.click(screen.getByText('Inscrever'))
  
  expect(mock).toHaveBeenCalledTimes(1)
  expect(mock).toHaveBeenCalledWith('chef@email.com')
})
