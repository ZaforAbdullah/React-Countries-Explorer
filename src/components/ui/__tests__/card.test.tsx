import { render, screen } from '@testing-library/react'
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '../card'
import React from 'react'

describe('Card Components', () => {
  it('renders Card with all subcomponents', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Test Title</CardTitle>
          <CardDescription>Test Description</CardDescription>
        </CardHeader>
        <CardContent>Test Content</CardContent>
        <CardFooter>Test Footer</CardFooter>
      </Card>
    )

    expect(screen.getByText('Test Title')).toBeInTheDocument()
    expect(screen.getByText('Test Description')).toBeInTheDocument()
    expect(screen.getByText('Test Content')).toBeInTheDocument()
    expect(screen.getByText('Test Footer')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(
      <Card className="custom-class" data-testid="test-card">
        Content
      </Card>
    )

    const card = screen.getByTestId('test-card')
    expect(card).toHaveClass('custom-class')
  })

  it('renders with default classes', () => {
    render(<Card data-testid="default-card">Content</Card>)

    const card = screen.getByTestId('default-card')
    expect(card).toBeInTheDocument()
  })

  describe('Card variants', () => {
    it('renders CardHeader with custom props', () => {
      render(
        <CardHeader className="custom-header" data-testid="header">
          Header content
        </CardHeader>
      )

      const header = screen.getByTestId('header')
      expect(header).toHaveClass('custom-header')
    })

    it('renders CardFooter with custom styling', () => {
      render(
        <CardFooter className="custom-footer" data-testid="footer">
          Footer content
        </CardFooter>
      )

      const footer = screen.getByTestId('footer')
      expect(footer).toHaveClass('custom-footer')
    })
  })

  describe('Card additional variants', () => {
    it('renders CardDescription with custom props', () => {
      render(
        <CardDescription className="custom-desc" data-testid="description">
          Test description
        </CardDescription>
      )

      const desc = screen.getByTestId('description')
      expect(desc).toHaveClass('custom-desc')
      expect(desc).toHaveTextContent('Test description')
    })

    it('renders all card components with forwarded refs', () => {
      const ref = React.createRef<HTMLDivElement>()
      render(
        <Card ref={ref} data-testid="card-ref">
          Content
        </Card>
      )

      expect(ref.current).toBeTruthy()
    })
  })
})
