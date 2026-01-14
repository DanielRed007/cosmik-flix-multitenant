import { act, render, screen } from '@testing-library/react';
import Home from '@/app/home/page';

describe('Home Page =>', () => {
  it('renders home page hero content', async () => {
    await act(async () => {
      render(<Home />);
    });

    // Text Queries
    const title = await screen.findByText("Cosmik");
    const subTitle = await screen.findByText("Your universal movie catalog");
    // Interaction Queries
    const signInButton = await screen.getByRole('link', { name: 'Sign In' });

    expect(title).toBeInTheDocument()
    expect(subTitle).toBeInTheDocument()
    
    expect(signInButton).toBeInTheDocument()
    expect(signInButton).toHaveAttribute('href',"auth/sign-in");
  });
});