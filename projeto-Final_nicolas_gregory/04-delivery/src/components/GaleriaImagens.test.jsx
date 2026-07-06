import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { GaleriaImagens } from './GaleriaImagens'

test('navega entre as imagens', async () => {
  const user = userEvent.setup()
  render(<GaleriaImagens imagens={["Foto A", "Foto B", "Foto C"]} />)
  
  expect(screen.getByAltText('Foto A')).toBeInTheDocument()
  
  await user.click(screen.getByLabelText('Próxima imagem'))
  expect(screen.getByAltText('Foto B')).toBeInTheDocument()
  
  await user.click(screen.getByLabelText('Imagem anterior'))
  expect(screen.getByAltText('Foto A')).toBeInTheDocument()
})

test('volta para a última imagem ao clicar anterior na primeira', async () => {
  const user = userEvent.setup()
  render(<GaleriaImagens imagens={["Foto A", "Foto B", "Foto C"]} />)
  
  await user.click(screen.getByLabelText('Imagem anterior'))
  expect(screen.getByAltText('Foto C')).toBeInTheDocument()
})
