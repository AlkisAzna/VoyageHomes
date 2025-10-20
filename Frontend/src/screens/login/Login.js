import {
  FormControl, Grid, Input,
  InputLabel, Snackbar, TextField, Typography
} from '@mui/material';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import { styled } from '@mui/material/styles';
import VpnKey from '@mui/icons-material/VpnKey';
import PropTypes from 'prop-types';
import * as React from 'react';
import {useNavigate} from "react-router-dom"
import loginImg from '../../assets/login.png';
import { loginUser } from '../../util/apiCalls';
import Register from '../register/Register';
export default function Login({isLoggedIn}) {


  const navigate = useNavigate();
  //This js file is to handle login user related design & backend API calls
  const [openSnack, setOpenSnack] = React.useState(false);
  const [lusername, setLUsername] = React.useState("");
  const [lpassword, setLPassword] = React.useState("");
  const [invalidError, setInvalidError] = React.useState('');
  const [isSignUpOpen, setIsSignUpOpen] = React.useState(false);
  const handleSnackClose = () => {
    setOpenSnack(!openSnack);
  };
  const lpasswordChange = (event) => {
    setLPassword(event.target.value);
  }

  const lusernameChange = (event) => {
    setLUsername(event.target.value);
  }

  //This method is to call backend, once all validations success
  const clickSignUp = () => {

    navigate("/register")
    //toggleModal();
    //setIsSignUpOpen(!isSignUpOpen);
  }


  const clickLogin = () => {
    if (lusername === "" || lusername === undefined || lpassword === "" || lpassword === undefined) {
      setOpenSnack(true);
    } else {
      loginUser(lusername, lpassword).then(resp => {
        console.log(resp);
        resp.json().then(data => {
          console.log(data);

          if (data !== null && data.email !== undefined && data.email !== "" && data.email !== "undefined"
            && data.email !== null) {
            localStorage.setItem("firstname", data.firstName);
            localStorage.setItem("lastname", data.lastName);
            localStorage.setItem("email", data.email);
            localStorage.setItem("userId", data.id);
            localStorage.setItem("token", data.token);
            localStorage.setItem("role", data.roles);
            localStorage.setItem("profilePicture", data.profilePic);
            // navigate("/home");
            isLoggedIn(true);
          } else {
            if(data !== null && data.message){
              setInvalidError(data.message);
            } else {
              setInvalidError('Invalid credentials!');
            }
           
          }
        });
      }).catch(error => {
        console.log("login user err " + error);
      })
    }
  }

  const toggleSignUpModal = () => {
    setIsSignUpOpen(!isSignUpOpen);

  }
  return (
    <React.Fragment>
      <Grid container style={{ width: '1500px !important' }}>

        <Grid item xs={12}>
            <FormControl required={true} fullWidth sx={{ m: 1 }}  variant="outlined" style={{ textAlign: 'center', paddingBottom:'4px' }}>
              <TextField
                label="Username"
                id="standard-adornment-lusername"
                type={'text'}
                defaultValue={lusername}
                onBlur={lusernameChange}
              />
            </FormControl>
            <FormControl required={true} fullWidth sx={{ m: 1 }} variant="outlined" style={{ textAlign: 'center', paddingBottom:'4px' }}>

              <TextField
                label="Password"
                id="standard-adornment-lpassword"
                type={'password'}
                defaultValue={lpassword}
                onBlur={lpasswordChange}
              />
            </FormControl>
            <span style={{
              fontWeight: 'bold',
              color: 'red',
            }}>{invalidError}</span>
<Box textAlign='center' style={{paddingTop:'5px'}}>
<Button variant='contained' size='large' style={{alignItems:'center', backgroundColor:'#EB5757', color:'#fff'}} onClick={clickLogin}>&nbsp;Sign In</Button>
</Box>
<br></br>
              
              <Typography>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Dont have an account? <Button color="primary" onClick={clickSignUp}>Sign Up</Button></Typography>
         

          <Snackbar
            style={{ whiteSpace: 'pre-wrap', width: '300px', top: '50%', bottom: '50%', left: '40%', right: '50%' }}
            autoHideDuration={1300}
            anchorOrigin={{
              vertical: "center",
              horizontal: "center"
            }}
            open={openSnack}
            onClose={handleSnackClose}
            message="Please fill out this field"
          />
          {/* <BootstrapDialog
            onClose={toggleSignUpModal}
            aria-labelledby="customized-dialog-title"
            open={isSignUpOpen}
          >
            <BootstrapDialogTitle id="customized-dialog-title" onClose={toggleSignUpModal} className="toolHeader" style={{ textAlign: 'center', backgroundColor: '#262673', color: 'white' }}>
              REGISTER
            </BootstrapDialogTitle>


            <Register toggleModal={toggleSignUpModal} />

          </BootstrapDialog> */}
        </Grid>
      </Grid>
    </React.Fragment>

  );
}