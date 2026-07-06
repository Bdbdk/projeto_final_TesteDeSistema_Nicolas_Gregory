import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Breadcrumb } from './Breadcrumb'

test('renderiza o breadcrumb com Início e os níveis', () => {
  render(
    <MemoryRouter>
      <Breadcrumb caminho={["Eletrônicos", "Fone"]} />
    </MemoryRouter>
  )
  expect(screen.getByRole('navigation', { name: 'Trilha de navegação' })).toBeInTheDocument()
  expect(screen.getByText('Início')).toBeInTheDocument()
  expect(screen.getByText((content) => content.includes('Eletrônicos'))).toBeInTheDocument()
  expect(screen.getByText((content) => content.includes('Fone'))).toBeInTheDocument()
})
