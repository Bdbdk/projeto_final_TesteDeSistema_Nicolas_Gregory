import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BarraBusca } from './BarraBusca'

test('chama onBuscar com o texto digitado ao submeter', async () => {
  const user = userEvent.setup()
  const mock = jest.fn()
  render(<BarraBusca onBuscar={mock} />)
  
  const input = screen.getByLabelText('Buscar produtos')
  await user.type(input, 'pizza')
  await user.click(screen.getByText('Buscar'))
  
  expect(mock).toHaveBeenCalledTimes(1)
  expect(mock).toHaveBeenCalledWith('pizza')
})
