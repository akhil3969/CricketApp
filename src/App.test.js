import { render, screen } from '@testing-library/react';
import App from './App';

// These tests run without Firebase keys, like a fresh clone of the repo.

function renderAt(path) {
    window.history.pushState({}, '', path);
    return render(<App />);
}

it('renders the home page', () => {
    renderAt('/');
    expect(screen.getByText(/entertaining game in/i)).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /live scores/i }).length).toBeGreaterThan(0);
});

it('sends logged-out users from the dashboard to the login page', () => {
    renderAt('/dashboard');
    expect(screen.getByRole('heading', { name: /sign in to your account/i })).toBeInTheDocument();
});

it('shows a 404 page for unknown URLs', () => {
    renderAt('/this-page-does-not-exist');
    expect(screen.getByText(/page not found/i)).toBeInTheDocument();
});
