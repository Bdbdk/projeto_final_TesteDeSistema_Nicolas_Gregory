import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import { IndicadorParcelas } from './IndicadorParcelas'

test('renderiza o parcelamento', () => {
  render(<IndicadorParcelas preco={120} />)
  expect(screen.getByText((content) => content.includes('em até') && content.includes('12x'))).toBeInTheDocument()
})
