import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import { Rodape } from './Rodape'

test('renderiza o rodapé', () => {
  render(<Rodape />)
  expect(screen.getByText('Sabor Express · Todos os direitos reservados.')).toBeInTheDocument()
})
