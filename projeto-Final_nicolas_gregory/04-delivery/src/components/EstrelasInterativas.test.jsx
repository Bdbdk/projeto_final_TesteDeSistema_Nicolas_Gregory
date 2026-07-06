import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { EstrelasInterativas } from './EstrelasInterativas'

test('chama onAvaliar com a nota ao clicar em uma estrela', async () => {
  const user = userEvent.setup()
  const mock = jest.fn()
  render(<EstrelasInterativas onAvaliar={mock} />)
  
  await user.click(screen.getByLabelText('Dar nota 3'))
  expect(mock).toHaveBeenCalledWith(3)
})
