import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Cabecalho } from './Cabecalho'

test('renderiza o cabeçalho com a quantidade do carrinho', () => {
  render(
    <MemoryRouter>
      <Cabecalho quantidadeCarrinho={3} />
    </MemoryRouter>
  )
  expect(screen.getByText('Carrinho (3)')).toBeInTheDocument()
})
