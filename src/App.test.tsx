// @vitest-environment jsdom
import { describe, expect, it, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('Innovation Engine app flow', () => {
  beforeEach(() => localStorage.clear());

  it('landing sells the venture with pricing and no fake checkout', () => {
    render(<App />);
    expect(screen.getByText(/Kill weak ideas early/)).toBeTruthy();
    expect(screen.getByText(/GH₵149\/mo/)).toBeTruthy();
    expect(screen.getByText(/AED 229\/mo/)).toBeTruthy();
    expect(screen.queryByText(/testimonial/i)).toBeNull();
  });

  it('audit → save → sprint flow works end to end', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getAllByRole('button', { name: /Audit my idea/ })[0]);
    await user.type(screen.getByPlaceholderText(/MoMo reconciliation/), 'Test venture QA');
    // Answer the strongest option on the first question of each criterion block.
    await user.click(screen.getByRole('button', { name: /Daily or every transaction/ }));
    expect(screen.getByText(/Live verdict/)).toBeTruthy();
    await user.click(screen.getByRole('button', { name: /Save evaluation/ }));
    expect(screen.getAllByText(/Saved on this device/)[0]).toBeTruthy();
    const stored = JSON.parse(localStorage.getItem('fwxplus-innovation-engine-v1') ?? '[]');
    expect(stored).toHaveLength(1);
    expect(stored[0].input.ideaName).toBe('Test venture QA');
    expect(stored[0].sprintTasks).toHaveLength(14);

    await user.click(screen.getAllByRole('button', { name: 'Sprint' })[0]);
    expect(screen.getAllByText(/14-day validation sprint/)[0]).toBeTruthy();
    expect(screen.getAllByText(/Counts only/)[0]).toBeTruthy();

    await user.click(screen.getAllByRole('button', { name: 'Saved Ideas' })[0]);
    expect(screen.getByText('Test venture QA')).toBeTruthy();
    expect(screen.getByRole('button', { name: /PLAN\.md/ })).toBeTruthy();
  });

  it('opportunity library separates verified facts from hypotheses', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getAllByRole('button', { name: 'Opportunities' })[0]);
    expect(screen.getByText(/UAE e-invoicing readiness/)).toBeTruthy();
    expect(screen.getAllByText(/FWXplus hypothesis — validate/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Verified facts \+ sources/).length).toBe(6);
  });

  it('keeps working when scrollTo returns a promise, as newer browsers do', async () => {
    const original = window.scrollTo;
    window.scrollTo = (() => Promise.resolve()) as unknown as typeof window.scrollTo;
    try {
      const user = userEvent.setup();
      render(<App />);
      for (const name of ['Idea Audit', 'Saved Ideas', 'Sprint', 'Opportunities', 'Home']) {
        await user.click(screen.getAllByRole('button', { name })[0]);
      }
      expect(screen.getByText(/Kill weak ideas early/)).toBeTruthy();
    } finally {
      window.scrollTo = original;
    }
  });
});
