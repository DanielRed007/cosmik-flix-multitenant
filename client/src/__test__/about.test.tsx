import { act, render, screen } from '@testing-library/react';
import About from '@/app/about/page';

describe('About Page =>', () => {
  it('renders about page hero', async () => {
    await act(async () => {
      render(<About />);
    });

    // screen.debug(undefined,20000)
    // Text Queries
    const about = await screen.findByText("About Cosmik");
    const subTitle = await screen.findByText("Our Story");

    // Navigation Queries
    const signUpButton = await screen.getByRole('link', { name: 'Get Started Free' });
    const featuresButton = await screen.getByRole('link', { name: 'Explore Features' });

    expect(about).toBeInTheDocument()
    expect(subTitle).toBeInTheDocument()

    expect(signUpButton).toBeInTheDocument()
    expect(signUpButton).toHaveAttribute('href',"auth/sign-up");

    expect(featuresButton).toBeInTheDocument()
    expect(featuresButton).toHaveAttribute('href',"/features");
  });
});