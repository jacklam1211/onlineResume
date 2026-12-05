import { act, render, screen } from '@testing-library/react';
import App from './App';
import RoleRotator from './components/RoleRotator';
import profile from './data/profile';

afterEach(() => {
  jest.useRealTimers();
});

test('renders portfolio sections, experience, skills, and languages', () => {
  render(<App />);

  expect(screen.getByText(/Hello World!/i)).toBeInTheDocument();
  expect(screen.getByText(/I am Jack Lam/i)).toBeInTheDocument();
  expect(
    screen.getByText(/The Hong Kong Polytechnic University/i)
  ).toBeInTheDocument();
  expect(
    screen.getByText(/Associate Technology Consultant, IBM/i)
  ).toBeInTheDocument();
  expect(screen.getByText('Spring Boot')).toBeInTheDocument();
  expect(screen.getByText('React.js')).toBeInTheDocument();
  expect(screen.getByText('Cantonese')).toBeInTheDocument();
  expect(screen.getByText('English')).toBeInTheDocument();
  expect(screen.getByText('Mandarin')).toBeInTheDocument();
});

test('renders social links with updated LinkedIn URL', () => {
  render(<App />);

  expect(screen.getByRole('link', { name: /GitHub/i })).toHaveAttribute(
    'href',
    'https://github.com/jacklam1211'
  );
  expect(screen.getByRole('link', { name: /LinkedIn/i })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/jack-lamkwanho/'
  );
  expect(screen.getByRole('link', { name: /Email/i })).toHaveAttribute(
    'href',
    'mailto:kwanho.jack.lam@gmail.com'
  );
});

test('RoleRotator transitions from Software Developer through target roles', () => {
  jest.useFakeTimers();

  render(
    <RoleRotator initialRole={profile.initialRole} roles={profile.roles} />
  );

  const advanceUntilText = (expectedText, maxSteps = 100) => {
    for (let i = 0; i < maxSteps; i += 1) {
      if (screen.queryByText(expectedText)) {
        return;
      }
      act(() => {
        jest.advanceTimersToNextTimer();
      });
    }
    expect(screen.getByText(expectedText)).toBeInTheDocument();
  };

  expect(screen.getByText('Software Developer')).toBeInTheDocument();

  advanceUntilText('Software Engineer');
  expect(screen.getByText(/^A\s*$/)).toBeInTheDocument();

  advanceUntilText('DevOps Engineer');
  expect(screen.getByText(/^A\s*$/)).toBeInTheDocument();

  advanceUntilText('IT Consultant');
  expect(screen.getByText(/^An\s*$/)).toBeInTheDocument();
});
