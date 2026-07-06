import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BotaoAdicionarCarrinho } from './BotaoAdicionarCarrinho'

test('chama onAdicionar ao clicar', async () => {
  const user = userEvent.setup()
  const mock = jest.fn()
  render(<BotaoAdicionarCarrinho onAdicionar={mock} />)
  
  await user.click(screen.getByText('Adicionar ao carrinho'))
  expect(mock).toHaveBeenCalledTimes(1)
})
