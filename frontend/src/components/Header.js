import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useMediaQuery,
  useTheme,
  Box,
  Menu,
  MenuItem,
  Divider,
  styled
} from '@mui/material';
import {
  Menu as MenuIcon,
  Movie as MovieIcon,
  Home as HomeIcon,
  LocalMovies as LocalMoviesIcon,
  Person as PersonIcon,
  ExitToApp as ExitToAppIcon,
  Dashboard as DashboardIcon,
  AccountCircle,
} from '@mui/icons-material';
import { logout } from '../redux/actions/userActions';

const PREFIX = 'Header';

const classes = {
  root: `${PREFIX}-root`,
  menuButton: `${PREFIX}-menuButton`,
  title: `${PREFIX}-title`,
  drawer: `${PREFIX}-drawer`,
  drawerPaper: `${PREFIX}-drawerPaper`,
  toolbar: `${PREFIX}-toolbar`,
  avatar: `${PREFIX}-avatar`,
  menuItem: `${PREFIX}-menuItem`,
  navLink: `${PREFIX}-navLink`,
  sectionDesktop: `${PREFIX}-sectionDesktop`,
  userSection: `${PREFIX}-userSection`,
};

const Root = styled('div')(({ theme }) => ({
  [`& .${classes.root}`]: {
    flexGrow: 1,
  },
  [`& .${classes.menuButton}`]: {
    marginRight: theme.spacing(2),
  },
  [`& .${classes.title}`]: {
    flexGrow: 1,
  },
  [`& .${classes.drawer}`]: {
    width: 240,
  },
  [`& .${classes.drawerPaper}`]: {
    width: 240,
  },
  [`& .${classes.toolbar}`]: theme.mixins.toolbar,
  [`& .${classes.avatar}`]: {
    margin: theme.spacing(1),
      backgroundColor: theme.palette.secondary.main,
  },
  [`& .${classes.menuItem}`]: {
    padding: theme.spacing(1, 3),
  },
  [`& .${classes.navLink}`]: {
    color: 'inherit',
    textDecoration: 'none',
  },
  [`& .${classes.sectionDesktop}`]: {
    display: 'none',
    [theme.breakpoints.up('md')]: {
      display: 'flex',
    },
  },
  [`& .${classes.userSection}`]: {
    display: 'flex',
    alignItems: 'center',
  },
}));

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const userMenuOpen = Boolean(anchorEl);

  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const toggleDrawer = (open) => (event) => {
    if (event && event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }
    setDrawerOpen(open);
  };

  const handleUserMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleUserMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    dispatch(logout());
    handleUserMenuClose();
    navigate('/');
  };

  const menuItems = [
    { text: 'Home', icon: <HomeIcon />, path: '/' },
    { text: 'Movies', icon: <LocalMoviesIcon />, path: '/movies' },
  ];

  const userMenuItems = [
    { text: 'My Bookings', icon: <MovieIcon />, path: '/my-bookings' },
  ];

  const adminMenuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/admin/dashboard' },
    { text: 'Movies', icon: <MovieIcon />, path: '/admin/movies' },
    { text: 'Bookings', icon: <MovieIcon />, path: '/admin/bookings' },
  ];

  const drawerList = () => (
    <div
      className={classes.list}
      role="presentation"
      onClick={toggleDrawer(false)}
      onKeyDown={toggleDrawer(false)}
    >
      <List>
        {menuItems.map((item) => (
          <ListItem
            button
            key={item.text}
            component={RouterLink}
            to={item.path}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
        
        {userInfo && (
          <>
            <Divider />
            {userMenuItems.map((item) => (
              <ListItem
                button
                key={item.text}
                component={RouterLink}
                to={item.path}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItem>
            ))}
            
            {userInfo.role === 'admin' && (
              <>
                <Divider />
                <ListItem>
                  <ListItemText primary="Admin" />
                </ListItem>
                {adminMenuItems.map((item) => (
                  <ListItem
                    button
                    key={item.text}
                    component={RouterLink}
                    to={item.path}
                  >
                    <ListItemIcon>{item.icon}</ListItemIcon>
                    <ListItemText primary={item.text} />
                  </ListItem>
                ))}
              </>
            )}
          </>
        )}
      </List>
    </div>
  );
  
  return (
    <Root>
      <AppBar position="static">
        <Toolbar className={classes.toolbar}>
          {isMobile && (
            <IconButton
              edge="start"
              className={classes.menuButton}
              color="inherit"
              aria-label="menu"
              onClick={toggleDrawer(true)}
            >
              <MenuIcon />
            </IconButton>
          )}
          
          <Typography variant="h6" className={classes.title}>
            <RouterLink to="/" className={classes.navLink}>
              MovieTix
            </RouterLink>
          </Typography>

          {!isMobile && (
            <Box>
              {menuItems.map((item) => (
                <Button
                  key={item.text}
                  color="inherit"
                  component={RouterLink}
                  to={item.path}
                >
                  {item.text}
                </Button>
              ))}
            </Box>
          )}

          <Box>
            {userInfo ? (
              <div className={classes.userSection}>
                <IconButton
                  aria-label="account of current user"
                  aria-controls="user-menu"
                  aria-haspopup="true"
                  onClick={handleUserMenuOpen}
                  color="inherit"
                >
                  <AccountCircle />
                  <Typography variant="body1" style={{ marginLeft: 8 }}>
                    {userInfo.username}
                  </Typography>
                </IconButton>
                <Menu
                  id="user-menu"
                  anchorEl={anchorEl}
                  keepMounted
                  open={userMenuOpen}
                  onClose={handleUserMenuClose}
                >
                  <MenuItem onClick={() => navigate('/profile')}>
                    <ListItemIcon>
                      <PersonIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Profile" />
                  </MenuItem>
                  <MenuItem onClick={handleLogout}>
                    <ListItemIcon>
                      <ExitToAppIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Logout" />
                  </MenuItem>
                </Menu>
              </div>
            ) : (
              <>
                <Button
                  color="inherit"
                  component={RouterLink}
                  to="/login"
                >
                  Login
                </Button>
                <Button
                  color="secondary"
                  variant="contained"
                  component={RouterLink}
                  to="/register"
                  style={{ marginLeft: 10 }}
                >
                  Register
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
        {drawerList()}
      </Drawer>
    </Root>
  );
};

export default Header;
