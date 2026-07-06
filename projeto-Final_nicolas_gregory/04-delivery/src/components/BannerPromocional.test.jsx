import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import { BannerPromocional } from './BannerPromocional'

test('renderiza a mensagem do banner', () => {
  render(<BannerPromocional mensagem="Promoção imperdível!" />)
  expect(screen.getByText('Promoção imperdível!')).toBeInTheDocument()
})
