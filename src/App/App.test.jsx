import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import App from './App';

test('shows public content, opens navigation and toggles the light switch', async () => {
  const fetchPublic = vi.fn(async (url) => ({
    ok: true,
    json: async () => url.startsWith('https://api.github.com/')
      ? [{ id: 42, name: 'Game project', description: 'Sample repository', html_url: 'https://github.com/example/game' }]
      : [{ id: 10, title: { rendered: 'Studio update' }, excerpt: { rendered: '<p>Details</p>' }, link: 'https://example.com/update' }],
  }));
  vi.stubGlobal('fetch', fetchPublic);
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Welcome to my Github Page!' })).toBeInTheDocument();
  expect(await screen.findByRole('link', { name: /Game project/i })).toHaveAttribute('href', 'https://github.com/example/game');
  expect(await screen.findByRole('link', { name: /Studio update/i })).toBeInTheDocument();
  expect(fetchPublic).toHaveBeenCalledWith('https://api.github.com/users/beardydevadventures/repos?sort=updated');

  const lights = screen.getByRole('checkbox', { name: 'Lights' });
  expect(lights).toBeChecked();
  fireEvent.click(lights);
  expect(lights).not.toBeChecked();
  fireEvent.click(screen.getByRole('button', { name: 'menu' }));
  expect(await screen.findByRole('link', { name: 'Portfolio Site' })).toBeInTheDocument();
});

test('keeps the homepage usable when the public feeds return errors or unexpected data', async () => {
  vi.stubGlobal('fetch', vi.fn(async (url) => url.startsWith('https://api.github.com/')
    ? { ok: false }
    : { ok: true, json: async () => ({ message: 'Unavailable' }) }));
  render(<App />);

  expect(await screen.findByText('Public repositories are temporarily unavailable.')).toBeInTheDocument();
  expect(await screen.findByText('Latest blog posts are temporarily unavailable.')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Welcome to my Github Page!' })).toBeInTheDocument();
});
