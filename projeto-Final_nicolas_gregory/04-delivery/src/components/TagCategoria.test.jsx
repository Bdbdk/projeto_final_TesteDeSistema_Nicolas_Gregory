import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import { TagCategoria } from './TagCategoria'

test('renderiza a categoria', () => {
  render(<TagCategoria categoria="Massas" />)
  expect(screen.getByText('Massas')).toBeInTheDocument()
})
