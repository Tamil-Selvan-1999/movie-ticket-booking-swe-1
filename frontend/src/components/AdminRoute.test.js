import React from 'react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import configureStore from 'redux-mock-store';
import '@testing-library/jest-dom';
import AdminRoute from './AdminRoute';

// Mock child component
const MockComponent = () => <div>Admin Content</div>;

const mockStore = configureStore([]);

describe('AdminRoute Component', () => {
  let store;
  
  const renderComponent = (initialState) => {
    store = mockStore(initialState);
    
    return render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/admin']}>
          <Routes>
            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <MockComponent />
                </AdminRoute>
              }
            />
            <Route path="/login" element={<div>Login Page</div>} />
            <Route path="/" element={<div>Home Page</div>} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );
  };

  it('renders children when user is admin', () => {
    const initialState = {
      userLogin: {
        userInfo: { 
          username: 'admin',
          role: 'admin' 
        },
      },
    };
    
    renderComponent(initialState);
    
    // Should render the admin content
    expect(screen.getByText('Admin Content')).toBeInTheDocument();
  });

  it('redirects to home when user is not admin', () => {
    const initialState = {
      userLogin: {
        userInfo: { 
          username: 'user',
          role: 'user' 
        },
      },
    };
    
    renderComponent(initialState);
    
    // Should redirect to home and not show admin content
    expect(screen.queryByText('Admin Content')).not.toBeInTheDocument();
    expect(screen.getByText('Home Page')).toBeInTheDocument();
  });

  it('redirects to login when user is not authenticated', () => {
    const initialState = {
      userLogin: {
        userInfo: null,
      },
    };
    
    renderComponent(initialState);
    
    // Should redirect to login and not show admin content
    expect(screen.queryByText('Admin Content')).not.toBeInTheDocument();
    expect(screen.getByText('Login Page')).toBeInTheDocument();
  });
});
