import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ToggleFavorito } from './ToggleFavorito'

test('alterna entre favoritar e favorito', async () => {
  const user = userEvent.setup()
  render(<ToggleFavorito />)
  
  expect(screen.getByText('Favoritar')).toBeInTheDocument()
  
  await user.click(screen.getByText('Favoritar'))
  expect(screen.getByText('Favorito ✓')).toBeInTheDocument()
  
  await user.click(screen.getByText('Favorito ✓'))
  expect(screen.getByText('Favoritar')).toBeInTheDocument()
})
