import { act, render, screen } from '@testing-library/react';
import App from './App';
import RoleRotator from './components/RoleRotator';
import profile from './data/profile';

afterEach(() => {
  jest.useRealTimers();
});

test('renders portfolio sections, LinkedIn work experience, skills, and languages', () => {
  render(<App />);

  expect(screen.getByText(/Hello World!/i)).toBeInTheDocument();
  expect(screen.getByText(/I am Jack Lam/i)).toBeInTheDocument();
  expect(
    screen.getByText(/The Hong Kong Polytechnic University/i)
  ).toBeInTheDocument();

  // IBM progression and tracks
  expect(screen.getByText('IBM')).toBeInTheDocument();
  expect(screen.getByText('Senior Consultant')).toBeInTheDocument();
  expect(screen.getByText('Consultant')).toBeInTheDocument();
  expect(screen.getByText('Associate Consultant')).toBeInTheDocument();
  expect(
    screen.getByText(/Technical Lead \| Data & Operations \(Aviation Sector\)/i)
  ).toBeInTheDocument();
  expect(
    screen.getByText(/DevOps Engineer \| DevOps Enterprise Suite \(Aviation Sector\)/i)
  ).toBeInTheDocument();

  // Earlier roles
  expect(screen.getByText(/Summer Internship, CLP/i)).toBeInTheDocument();
  expect(
    screen.getByText(/Project Coordinator, Hong Kong RFID/i)
  ).toBeInTheDocument();

  // Skills & Languages
  expect(screen.getByText('Red Hat OpenShift')).toBeInTheDocument();
  expect(screen.getByText('Spring Batch')).toBeInTheDocument();
  expect(screen.getByText('Express.js')).toBeInTheDocument();
  expect(screen.getByText('Dagster')).toBeInTheDocument();
  expect(screen.getByText('Pandas')).toBeInTheDocument();
  expect(screen.getByText('React.js')).toBeInTheDocument();
  expect(screen.queryByText('Hibernate')).not.toBeInTheDocument();
  expect(screen.queryByText('PyTorch')).not.toBeInTheDocument();
  expect(screen.queryByText('Matplotlib')).not.toBeInTheDocument();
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

test('renders Projects section with gaap3 website link and description', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /Projects/i })).toBeInTheDocument();

  const projectLink = screen.getByRole('link', { name: /gaap3/i });
  expect(projectLink).toHaveAttribute('href', 'https://gaap3.pages.dev/');
  expect(projectLink).toHaveAttribute('target', '_blank');
  expect(projectLink).toHaveAttribute('rel', 'noopener noreferrer');

  expect(
    screen.getByText(/Zero-Knowledge Encrypted Squad Planner/i)
  ).toBeInTheDocument();
  expect(screen.getByText(/AES-256-GCM/i)).toBeInTheDocument();
  expect(screen.getByText('05. contact')).toBeInTheDocument();
});
