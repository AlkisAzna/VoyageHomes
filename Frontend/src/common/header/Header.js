import { DarkMode, LightMode } from '@mui/icons-material';
import { Avatar, Divider, Link, Tooltip } from "@mui/material";
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import MenuIcon from '@mui/icons-material/Menu';
import { alpha, styled, useTheme } from '@mui/material/styles';
import { useContext, useRef, useState } from 'react';

import Logo from '../../assets/logo.png';

//import { withStyles } from '@mui/styles';

import hexRgb from 'hex-rgb';


import { IconButton } from '@mui/material';
import Container from '@mui/material/Container';
import InputBase from '@mui/material/InputBase';
import TextField from '@mui/material/TextField';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import PropTypes from 'prop-types';
import * as React from 'react';
import { logoutUser } from '../../util/apiCalls';
import "./Header.css";
import { ThemeContext } from './ThemeContext';
import { useNavigate } from 'react-router-dom';
import Profile from '../../screens/profile/Profile';



export default function Header({isLoggedIn}) {

  if(localStorage.getItem("userId") !== ""){
    isLoggedIn=true;
  }

  const muiTheme = useTheme();
  //This js file is to design & api calls related to header section in ui screen
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = React.useState(false);
  const [isProfileOpen, setIsProfileOpen] = React.useState(false);
  const [selectValue, setSelectValue] = React.useState("");
  const [anchorEl, setAnchorEl] = React.useState(null);
  const isMenuOpen = Boolean(anchorEl);
  const [value, setValue] = React.useState(1);
  const handleMenuClose = () => {
    setAnchorEl(null);
  };
  const menuId = 'primary-search-account-menu';
  const handleProfileMenuOpen = (event) => {
    // console.log("clcke",event.currentTarget);
    setAnchorEl(event.currentTarget);
  };
  let datas = {
    label: ""
  }
  const [logButtonName, setlogButtonName] = React.useState(isUserSessionAlreadyExist());
  const theme = useContext(ThemeContext)
  const darkMode = theme.state.darkMode
  const anchorRef = useRef < HTMLButtonElement > (null);
  const onClick = () => {
    if (darkMode) {
      theme.dispatch({ type: 'LIGHTMODE' })
    } else {
      theme.dispatch({ type: 'DARKMODE' })
    }
  }

  //This function is to validate user session exists or not
  function isUserSessionAlreadyExist() {
    if (localStorage.getItem("email") !== "" && localStorage.getItem("email") !== undefined
      && localStorage.getItem("email") !== null) {
      return "LOGOUT";
    } else {
      return "LOGIN";
    }
  }

  const logout = () =>{
    localStorage.removeItem("firstname");
      localStorage.removeItem("lastname");
      localStorage.removeItem("email");
      localStorage.removeItem("userId");
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("profilePicture");
      navigate('/home');
  }

  function toggleModal() {
    //alert(selectValue);
    if (logButtonName === 'LOGOUT') {
      logoutUser(localStorage.getItem("userId")).then(resp => {
        console.log(resp);
        resp.json().then(data => {
          console.log(data);
        });
      });
      localStorage.removeItem("firstname");
      localStorage.removeItem("lastname");
      localStorage.removeItem("email");
      localStorage.removeItem("userId");
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      setlogButtonName("LOGIN");
      //window.location.replace("/")
    } else {
      setIsOpen(!isOpen);
    }
  }

  function toggleProfileModal() {
    setIsProfileOpen(!isProfileOpen);
  }

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
 

  //alert(selectValue);
  const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiDialogContent-root': {
      padding: theme.spacing(2),
      //width: '300px !important',
      overflowY: 'unset'
    },
    '& .MuiDialogActions-root': {
      padding: theme.spacing(1),
    },
  }));

  const BootstrapProfileDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiDialogContent-root': {
      padding: theme.spacing(2),
      //width: '300px !important',
      overflowY: 'unset'
    },
    '& .MuiDialogActions-root': {
      // padding: theme.spacing(1),
      // minWidth: '700px'
    },
  }));

  const Search = styled('div')(({ theme }) => ({
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.common.white, 0.15),
    '&:hover': {
      backgroundColor: alpha(theme.palette.common.white, 0.25),
    },
    marginRight: theme.spacing(2),
    marginLeft: 0,
    width: '100%',
    [theme.breakpoints.up('sm')]: {
      marginLeft: theme.spacing(3),
      width: 'auto',
    },
  }));



  const SearchIconWrapper = styled('div')(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }));
  const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    '& .MuiInputBase-input': {
      border: '2px SOLID red',
      padding: theme.spacing(1, 1, 1, 0),
      // vertical padding + font size from searchIcon
      paddingLeft: `calc(1em + ${theme.spacing(4)})`,
      transition: theme.transitions.create('width'),
      width: '100%',
      [theme.breakpoints.up('md')]: {
        width: '20ch',
      },
    },
  }));
  const BootstrapDialogTitle = (props) => {
    const { children, onClose, ...other } = props;
    return (
      <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
        {children}
        {onClose ? (
          <IconButton
            aria-label="close"
            onClick={onClose}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
          </IconButton>
        ) : null}
      </DialogTitle>
    );
  };

  // const TextFieldAppbar = withStyles({
  //   root: {
  //     width: 150,
  //     '& .MuiOutlinedInput-root': {
  //       borderRadius: '0px',
  //       borderRight: '1px solid rgba(' + Object.values(hexRgb(muiTheme.palette.primary.main)).slice(0, 3) + ',0.07)',
  //       [muiTheme.breakpoints.down('sm')]: {
  //         borderRight: 'none',
  //         borderBottom: '1px solid rgba(' + Object.values(hexRgb(muiTheme.palette.primary.main)).slice(0, 3) + ',0.07)',
  //       },
  //       '& fieldset': {
  //         borderWidth: '0',
  //         borderRadius: '16px',
  //       },
  //     },
  //   },
  // })(TextField)

  // const TextFieldDrawer = withStyles({
  //   root: {
  //     width: '100%',
  //     '& .MuiOutlinedInput-root': {
  //       '& input': {
  //         marginTop: '0.5em',
  //       },
  //       '& .MuiOutlinedInput-notchedOutline ': {
  //         top: 0,
  //         '& legend': { display: 'none' },
  //       },
  //     },
  //   },
  // })(TextFieldAppbar)

  // Drawer
  const [openDrawerSearch, setOpenDrawerSearch] = useState(false)
  const toggleDrawerSearch = () => setOpenDrawerSearch(!openDrawerSearch)

  BootstrapDialogTitle.propTypes = {
    children: PropTypes.node,
    onClose: PropTypes.func.isRequired,
  };

 


  const appBar = (
    <>
      <AppBar color="transparent" position="sticky" sx={{ height: 'auto', padding: '1em 0', backgroundColor: alpha(muiTheme.palette.background.paper, 0.7), backdropFilter: 'blur(20px)', boxShadow: 0 }}>
        <Container sx={{ height: '100%' }} maxWidth="lg">
          <Toolbar disableGutters sx={{ height: '100%', flexWrap: 'wrap' }}>
            <Box
              component="img"
              sx={{
                height: 50, cursor:'pointer'
              }}
              alt="Logo"
              onClick={()=> navigate("/")}
              src={Logo}
            />&nbsp;&nbsp;<Typography fontWeight={700} fontSize={"1.8rem"} fontFamily={"saira"} style={{cursor:'pointer'}}onClick={()=> navigate("/")}>Voyage Homes</Typography>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            <Box sx={{ display: { xs: 'none', md: 'flex' }}}>
              
              {localStorage.getItem('role') === 'host' ? (
                <>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                  <Link 
                    onClick={()=> navigate("/house")}
                    sx={{ color: '#EB5757', textDecoration:'none', cursor:'pointer' }}
                    >
                    <Typography fontWeight={700}>MY HOUSES</Typography>
                  </Link>
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                  <Link
                  onClick={()=> navigate("/message")} 
                    sx={{color: '#EB5757', textDecoration:'none', cursor:'pointer' }}
                    >
                    <Typography  fontWeight={700}>MESSAGES</Typography>
                  </Link>
                </>
              ) : (
                ''
              )}
              {localStorage.getItem('role') === 'tenant' ? (
                <>
                 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                  <Link 
                  
                    onClick={()=> navigate("/bookings")}
                    sx={{ color: '#EB5757', textDecoration:'none', cursor:'pointer' }}
                    >
                    <Typography fontWeight={700}>RESERVATIONS</Typography>
                  </Link>
                </>
              ) : (
                ''
              )}

{localStorage.getItem('role') === 'admin' ? (
                <>
                 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                  <Link 
                    onClick={()=> navigate("/users")}
                    sx={{  color: '#EB5757', textDecoration:'none', cursor:'pointer'  }}
                    >
                    <Typography fontWeight={700}>HOSTS</Typography>
                  </Link>
                </>
              ) : (
                ''
              )}

{localStorage.getItem('role') === 'admin' ? (
                <>
                 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                  <Link 
                    onClick={()=> navigate("/data")}
                    sx={{  color: '#EB5757', textDecoration:'none', cursor:'pointer'  }}
                    >
                    <Typography fontWeight={700}>EXPORT DATA</Typography>
                  </Link>
                </>
              ) : (
                ''
              )}


            </Box>
            <Box sx={{ flexGrow: 1, mx: 2 }} />
            {/* <IconButton
              onClick={onClick}
              color="inherit"
              sx={{
                marginRight: '0.5em',
                [muiTheme.breakpoints.down('md')]: {
                  margin: 0,
                },
              }}
            >
              {darkMode ? <DarkMode /> : <LightMode />}
            </IconButton> */}
            <Box
              display="flex"
              justifyContent="center"
              sx={{
                [muiTheme.breakpoints.down('md')]: {
                  paddingTop: '1.5em',
                  flexBasis: '100%',
                },
              }}
            >
              {/* <Tooltip title={localStorage.getItem('username')}>
            <IconButton onClick={handleProfileMenuOpen} aria-controls={menuId} sx={{ p: 0 }}>
           <AccountCircleIcon/>
           </IconButton>
           </Tooltip> */}


                <IconButton onClick={handleProfileMenuOpen} aria-controls={isMenuOpen ? menuId : undefined} aria-haspopup="true"
                  aria-expanded={isMenuOpen ? 'true' : undefined} sx={{ p: 0 }} style={{justifyContent:'space-between'}}>
                    <Button variant='outlined' style={{borderRadius:'50px'}}>
                    <MenuIcon/> &nbsp;&nbsp;&nbsp;&nbsp;
                  {
                    localStorage.getItem('profilePicture') ? (
                      <Avatar src={localStorage.getItem('profile')}>
                        <img height={40} width={40} src={'data:image/png;base64,' + localStorage.getItem('profilePicture')} />
                      </Avatar>
                    ) : (
                      <Avatar src={localStorage.getItem('profile')}>
                      </Avatar>
                    )
                  }
</Button>
                </IconButton>



              <Menu
                anchorEl={anchorEl}
                // anchorOrigin={{
                //   vertical: 'top',
                //   horizontal: 'right',
                // }}
                id={menuId}
                keepMounted
                // transformOrigin={{
                //   vertical: 'top',
                //   horizontal: 'right',
                // }}
                open={isMenuOpen}
                onClose={handleMenuClose}

                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                transformOrigin={{ vertical: 'top', horizontal: 'center' }}
              >
                {
                    localStorage.getItem('userId') ? (
                      <>
                <MenuItem onClick={()=> navigate("/profile")} >Profile</MenuItem>
                <Divider />
                <MenuItem onClick={logout}>Log out</MenuItem>
                </>
                    ):(
                      <>
                      <MenuItem onClick={()=>navigate("/")}>Sign In</MenuItem>
                <Divider />
                <MenuItem onClick={()=>navigate("/register")}>Sign Up</MenuItem>
                </>
                    )
}
              </Menu>


            </Box>
          </Toolbar>
        </Container>
      </AppBar>
</>
  )
  return (
    appBar
  );
}