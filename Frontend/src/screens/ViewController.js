import React from "react";
//import { BrowserRouter as Router, Route } from "react-router-dom";
import { Route, Routes } from 'react-router-dom';
import Home from "./Home/dashboard";
import { useContext, useState } from 'react';
import { ThemeContext } from "../common/header/ThemeContext";
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { StarRounded } from '@mui/icons-material';
import { Box, Button, Card, CardContent, CardMedia, Container, CssBaseline, Grid, Stack, Typography } from '@mui/material'
import Register from "./register/Register";
import Property from "./Property/property";
import PropertyView from "./Property/viewProperty";
import Profile from "./profile/Profile";
import UserMgmt from "./Usermgmt/Usermgmt";
import ExportData from "./data/Export";
import Message from "./messages/Message";
import Reserve from "./Reservation/Reserve";

const light = createTheme({
  palette: {
    mode: 'light',

    primary: {
      main: '#000',
    },
    secondary: {
      main: '#EB5757',
    },
  },
}),
dark = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#1D1F20',
    },
    primary: {
      main: '#fff',
    },
    secondary: {
      main: '#EB5757',
    },
  },
})

const Controller = () => {
  const baseUrl = "/api/v1/";
  const theme = useContext(ThemeContext)
  const darkMode = theme.state.darkMode
  return (
    <ThemeProvider theme={darkMode ?  light : dark}>
      <CssBaseline enableColorScheme />
    <Routes>
      
        <Route path="/" element={<Home/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/home" element={<Home/>} />
        <Route path="/house" element={<Property />} />
        <Route path="/bookings" element={<Reserve />} />
		<Route path="/users" element={<UserMgmt />} />
       <Route path="/data" element={<ExportData />} /> 
        <Route path="/message" element={<Message />} />
        <Route path="/house/:houseId"  element={<PropertyView />} />
    </Routes>
        
    </ThemeProvider>
  );
};

export default Controller;
