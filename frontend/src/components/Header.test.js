import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import configureStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import '@testing-library/jest-dom';
import Header from './Header';
import useMediaQuery from '@mui/material/useMediaQuery';

// Mock the useNavigate hook
const mockNavigate = jest.fn();

jest.mock('@mui/material/useMediaQuery');

// Mock the useNavigate hook from react-router-dom
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

const middlewares = [thunk];
const mockStore = configureStore(middlewares);

describe('Header Component', () => {
  let store;
  
  const initialState = {
    userLogin: {
      userInfo: null,
    },
  };

  const renderComponent = (state = initialState) => {
    store = mockStore(state);
    
    return render(
      <Provider store={store}>
        <MemoryRouter>
          <Header />
        </MemoryRouter>
      </Provider>
    );
  };

  beforeEach(() => {
    // Reset all mocks before each test
    jest.clearAllMocks();
    useMediaQuery.mockReturnValue(false); // Default to desktop view
  });

  it('renders the header with logo and navigation links', () => {
    renderComponent();
    
    // Check if logo is rendered
    expect(screen.getByText('MovieTix')).toBeInTheDocument();
    
    // Check if navigation links are rendered
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Movies')).toBeInTheDocument();
    
    // Check if login/register buttons are rendered when user is not logged in
    expect(screen.getByText('Login')).toBeInTheDocument();
    expect(screen.getByText('Register')).toBeInTheDocument();
  });

  it('shows user menu when user is logged in', () => {
    const userState = {
      userLogin: {
        userInfo: {
          username: 'testuser',
          role: 'user',
        },
      },
    };
    
    renderComponent(userState);
    
    // Check if username is displayed
    expect(screen.getByText('testuser')).toBeInTheDocument();
    
    // Open user menu
    const userButton = screen.getByLabelText('account of current user');
    fireEvent.click(userButton);
    
    // Check if menu items are displayed
    expect(screen.getByText('Profile')).toBeInTheDocument();
    expect(screen.getByText('Logout')).toBeInTheDocument();
  });

  it('displays admin menu items when user is an admin', () => {
    const adminState = {
      userLogin: {
        userInfo: {
          username: 'admin',
          role: 'admin',
        },
      },
    };
    
    // Set to mobile view to test the drawer
    useMediaQuery.mockReturnValue(true);
    
    renderComponent(adminState);
    
    // Open the mobile menu
    const menuButton = screen.getByLabelText('menu');
    fireEvent.click(menuButton);
    
    // Check if admin menu items are displayed
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Movies')).toBeInTheDocument();
    expect(screen.getByText('Bookings')).toBeInTheDocument();
  });

  it('calls logout action when logout is clicked', () => {
    const userState = {
      userLogin: {
        userInfo: {
          username: 'testuser',
          role: 'user',
        },
      },
    };
    
    renderComponent(userState);
    
    // Open user menu
    const userButton = screen.getByLabelText('account of current user');
    fireEvent.click(userButton);
    
    // Click logout
    const logoutButton = screen.getByText('Logout');
    fireEvent.click(logoutButton);
    
    // Check if logout action was dispatched
    const actions = store.getActions();
    expect(actions[0].type).toBe('USER_LOGOUT');
    
    // Check if navigate was called with '/'
    expect(mockNavigate).toHaveBeenCalledWith('/');
  });

  it('navigates to login page when login button is clicked', () => {
    renderComponent();
    
    const loginButton = screen.getByText('Login');
    fireEvent.click(loginButton);
    
    // Since we're using MemoryRouter, we can check the navigation action
    expect(mockNavigate).toHaveBeenCalledWith('/login');
  });

  it('navigates to register page when register button is clicked', () => {
    renderComponent();
    
    const registerButton = screen.getByText('Register');
    fireEvent.click(registerButton);
    
    expect(mockNavigate).toHaveBeenCalledWith('/register');
  });
});
