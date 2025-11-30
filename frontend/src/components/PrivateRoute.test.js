import React from 'react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import configureStore from 'redux-mock-store';
import '@testing-library/jest-dom';
import PrivateRoute from './PrivateRoute';

// Mock child component
const MockComponent = () => <div>Protected Content</div>;

const mockStore = configureStore([]);

describe('PrivateRoute Component', () => {
  let store;
  
  const renderComponent = (initialState) => {
    store = mockStore(initialState);
    
    return render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/protected']}>
          <Routes>
            <Route
              path="/protected"
              element={
                <PrivateRoute>
                  <MockComponent />
                </PrivateRoute>
              }
            />
            <Route path="/login" element={<div>Login Page</div>} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );
  };

  it('renders children when user is authenticated', () => {
    const initialState = {
      userLogin: {
        userInfo: { username: 'testuser' },
      },
    };
    
    renderComponent(initialState);
    
    // Should render the protected content
    expect(screen.getByText('Protected Content')).toBeInTheDocument();
  });

  it('redirects to login when user is not authenticated', () => {
    const initialState = {
      userLogin: {
        userInfo: null,
      },
    };
    
    renderComponent(initialState);
    
    // Should redirect to login and not show protected content
    expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
    expect(screen.getByText('Login Page')).toBeInTheDocument();
  });
});
