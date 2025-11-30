import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Container } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import MovieListPage from './pages/MovieListPage';
import MovieDetailsPage from './pages/MovieDetailsPage';
import MyBookingsPage from './pages/MyBookingsPage';
import AdminDashboardPage from './pages/admin/DashboardPage';
import AdminMoviesPage from './pages/admin/MoviesPage';
import AdminBookingsPage from './pages/admin/BookingsPage';
import AdminUsersPage from './pages/admin/UsersPage';
import MovieCreatePage from './pages/admin/MovieCreatePage';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';

// Actions
import { checkAuthStatus } from './redux/actions/userActions';

function App() {
  const dispatch = useDispatch();
  const location = useLocation();
  // userInfo is not used in this component, but we keep the selector for potential future use
  useSelector((state) => state.userLogin);

  useEffect(() => {
    // Check authentication status on initial load and when location changes
    dispatch(checkAuthStatus());
  }, [dispatch, location.pathname]);

  return (
    <>
      <Header />
      <main className='py-3'>
        <Container>
          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/login' element={<LoginPage />} />
            <Route path='/register' element={<RegisterPage />} />
            <Route path='/movies' element={<MovieListPage />} />
            <Route path='/movie/:id' element={<MovieDetailsPage />} />
            
            {/* Protected Routes */}
            <Route
              path='/my-bookings'
              element={
                <PrivateRoute>
                  <MyBookingsPage />
                </PrivateRoute>
              }
            />

            {/* Admin Routes */}
            <Route
              path='/admin/dashboard'
              element={
                <AdminRoute>
                  <AdminDashboardPage />
                </AdminRoute>
              }
            />
            <Route
              path='/admin/movies'
              element={
                <AdminRoute>
                  <AdminMoviesPage />
                </AdminRoute>
              }
            />
            <Route
              path='/admin/movies/create'
              element={
                <AdminRoute>
                  <MovieCreatePage />
                </AdminRoute>
              }
            />
            <Route
              path='/admin/bookings'
              element={
                <AdminRoute>
                  <AdminBookingsPage />
                </AdminRoute>
              }
            />
            <Route
              path='/admin/users'
              element={
                <AdminRoute>
                  <AdminUsersPage />
                </AdminRoute>
              }
            />
          </Routes>
        </Container>
      </main>
      <Footer />
    </>
  );
}

export default App;
