import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import { Avaliacao } from './Avaliacao'

test('renderiza a quantidade correta de estrelas', () => {
  render(<Avaliacao nota={3} />)
  expect(screen.getByLabelText('Nota 3 de 5')).toBeInTheDocument()
})
