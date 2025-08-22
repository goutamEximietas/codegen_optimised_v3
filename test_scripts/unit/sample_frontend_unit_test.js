/**
 * Sample Unit Test for Frontend Component
 * Using Jest and React Testing Library
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import TaskItem from '../../src/frontend/components/TaskItem';

describe('TaskItem component', () => {
  test('renders task title', () => {
    render(<TaskItem title="Test Task" />);
    expect(screen.getByText('Test Task')).toBeInTheDocument();
  });
});
