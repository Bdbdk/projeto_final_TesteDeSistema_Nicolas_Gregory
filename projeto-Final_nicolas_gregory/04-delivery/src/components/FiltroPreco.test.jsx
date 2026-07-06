import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FiltroPreco } from './FiltroPreco'

test('chama onFiltrar com a faixa correta', async () => {
  const user = userEvent.setup()
  const mock = jest.fn()
  render(<FiltroPreco onFiltrar={mock} />)
  
  await user.click(screen.getByText('Até R$ 100'))
  expect(mock).toHaveBeenCalledWith('ate-100')
  
  await user.click(screen.getByText('Acima de R$ 100'))
  expect(mock).toHaveBeenCalledWith('acima-100')
})
