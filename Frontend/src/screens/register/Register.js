import {
  FormControl, Grid, Input,Box,
  InputLabel, MenuItem, Select, Snackbar, TextField, Typography
} from '@mui/material';
import Autocomplete, { createFilterOptions } from "@mui/material/Autocomplete";
import Button from '@mui/material/Button';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import {useNavigate} from "react-router-dom"
import ThumbUpAlt from '@mui/icons-material/ThumbUpAlt';
import * as React from 'react';
import { getAllCitiesByCountry, getAllCountries, getAllStatesByCountry, isEmailAlreadyExists, isUserNameAlreadyExists, registerUser } from '../../util/apiCalls';
import { Card } from '@mui/material';
import Header from '../../common/header/Header';
export default function Register() {
  const navigate = useNavigate();
  //This js file is mainly to register users and it will take care all validations as well
  const [openSnack, setOpenSnack] = React.useState(false);
  const [emailError, setEmailError] = React.useState('');
  const [usernameError, setUsernameError] = React.useState('');
  const [mobileError, setMobileError] = React.useState('');
  const [cpasswordError, setcPasswordError] = React.useState('');
  const [invalidError, setInvalidError] = React.useState('');
  const [snackMessage, setSnackMessage] = React.useState('');
  const [countries, setCountries] = React.useState([]);
  const [states, setStates] = React.useState([]);
  const [cities, setCities] = React.useState([]);
  const [stateDisable, setStateDisable] = React.useState(true);
  const [cityDisable, setCityDisable] = React.useState(true);
  const [selectedCountry, setSelectedCountry] = React.useState("");
  const [selectedState, setSelectedState] = React.useState("");
  const [selectedCity, setSelectedCity] = React.useState("");
  const [username, setUsername] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [cpassword, setCPassword] = React.useState("");
  const [mobile, setMobile] = React.useState("");
  const [fname, setFName] = React.useState("");
  const [lname, setLName] = React.useState("");
  const [role, setRole] = React.useState("");
  const [street, setStreet] = React.useState("");
  const [file, setFile] = React.useState(null);
  const[profilePic, setProfilePic] = React.useState("");

  React.useEffect(() => {
    getAllCountries().then(resp => {
      console.log(resp);
      resp.json().then(data => {
        setCountries(data);
      })
    });
  }, []);

  const handleCountryChange = (e) => {
    if(e.target.value !== ""){
      setSelectedCountry(e.target.value);
      setSelectedCity("");
      setSelectedState("");
      getAllStatesByCountry(e.target.value).then(resp => {
        console.log(resp);
        resp.json().then(data => {
          setStates(data);
          setStateDisable(false);
          setCityDisable(true);
          
        })
      });
    }
    
  };

  const handleStateChange = (e) => {
    if(e.target.value !== "") {
      setSelectedCity("");
      setSelectedState(e.target.value);
      getAllCitiesByCountry(selectedCountry, e.target.value).then(resp => {
        console.log(resp);
        resp.json().then(data => {
          setCities(data);
          setCityDisable(false);
          
        })
      });
    }
    
  };

  const passwordChange = (event) => {
    setPassword(event.target.value);
  }

  const cpasswordChange = (event) => {
    setCPassword(event.target.value);
  }

  const handleEmailExists = (e) => {
    if(e.target.value!==""){
      isEmailAlreadyExists(e.target.value).then(resp => {
        resp.json().then(data => {
          console.log(data);
          if(data.present===true){
            setEmailError("Email already taken");
          } else {
            setEmailError("");
          }
          });
      })
    }
  
  }

  const handleUserNameExists = (e) => {
    if(e.target.value!==""){
      isUserNameAlreadyExists(e.target.value).then(resp => {
        resp.json().then(data => {
          if(data.present===true){
            setUsernameError("Username already taken");
          } else {
            setUsernameError("");
          }
        });
      })
    }
    }

  const emailChange = (event) => {
    setEmail(event.target.value);
    if (!ValidateEmail(event.target.value)) {
      setEmailError('Enter valid Email!');
    } else {
      setEmailError('');
    }
  }

  const nameFChange = (event) => {
    setFName(event.target.value);
  }

  const nameLChange = (event) => {
    setLName(event.target.value);
  }

  const roleChange = (event) => {
    setRole(event.target.value);
  }

  const streetChange = (event) => {
    setStreet(event.target.value);
  }

  const clickRegister = () => {

    if (!file) {
      setSnackMessage('Please choose profile picture');
      setOpenSnack(true);
      return false;
    }
    
    if (email === "" || email === undefined || password === "" || password === undefined ||
      fname === "" || fname === undefined || lname === "" || lname === undefined || role === "" || role === undefined ||
      username === "" || username === undefined || mobile === "" || mobile === undefined || street === "" || street === undefined ||
      selectedCity === "" || selectedCity === undefined ||
      selectedState === "" || selectedState === undefined || selectedCountry === "" || selectedCountry === undefined ) {
      setSnackMessage('Please fill out this field');
      setOpenSnack(true);
    } else if (!ValidateEmail(email)) {
      return false;
    } else if (password != cpassword) {
      setcPasswordError('Password mismatched!');
      return false;
    } else if (!phonenumber(mobile)) {
      setMobileError('Mobile number is not valid');
      return false;
    } else {
      let userRole = role;
      const formData = new FormData();
    formData.append('profile', profilePic);
    formData.append('userData', JSON.stringify({
      userName: username,
      firstName: fname,
      lastName: lname,
      emailId: email,
      password: password,
      mobileNumber: mobile,
      role: role,
      street: street,
      city: selectedCity,
      state: selectedState,
      country: selectedCountry
    }))
      registerUser(formData).then(result => {

        setUsername("");
          setFName("");
          setLName("");
          setEmail("");
          setPassword("");
          setCPassword("");
          
          setcPasswordError("");
          console.log("201",role);
          if(role==="HOST"){
            console.log("203",role);
            setSnackMessage('Registration successful! Your application is pending approval by application Admin!');
            setOpenSnack(true);
            setTimeout(function () {
              navigate('/home');
            }, 5000);
          } else {
            console.log("210",role);
            setSnackMessage('Registration success! Please sign in to search for houses!');
            setOpenSnack(true);
            setTimeout(function () {
              navigate('/home');
            }, 2000);
          }
    })
      .catch(error => {
        console.log(error)
        setSnackMessage(error.response.data.message);
        setOpenSnack(true);
      })


    }
  }

  function ValidateEmail(mail) {
    if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(mail)) {
      return (true)
    }
    return (false)
  }

  function phonenumber(mobile) {
    var phoneno = /^\d{10}$/;
    if (mobile.match(phoneno)) {
      return true;
    }
    else {
      return false;
    }
  }

  const clickLogin = () => {
    navigate("/home")
  }

  const [logButtonName, setlogButtonName] = React.useState("LOGIN");

  const handleSnackClose = () => {
    setOpenSnack(!openSnack);
  };

  function uploadProfilePic(e){
    setFile(e.target.files[0]);
    setProfilePic(e.target.files[0]);
    setFile(URL.createObjectURL(e.target.files[0]))
  }
  const dummyProfile="https://img.freepik.com/free-icon/user_318-159711.jpg";
 
  return (
    <React.Fragment >
      <Header  />
      <br></br>
      <Card style={{borderRadius:'20px', padding:'20px', margin:'20px'}}>
        <Box style={{paddingTop:'5px'}}>
        <Grid style={{ gap: 5 }} container justify="space-around">
          
          
          <Grid md={5}>
            
          <FormControl required={true} fullWidth variant="outlined" style={{ textAlign: 'center', paddingBottom:'15px' }}>
          <TextField
              label="First Name"
              size="small"
              id="standard-adornment-fname"
              type={'text'}
              value={fname}
              onChange={nameFChange}
            />
          </FormControl><br></br>

          <FormControl required={true} fullWidth variant="outlined" style={{ textAlign: 'center', paddingBottom:'15px'}}>
          <TextField
              label="Last Name"
              size="small"
              id="standard-adornment-fname"
              type={'text'}
              value={lname}
              onChange={nameLChange}
            />
          </FormControl><br></br>

          <FormControl required={true} fullWidth variant="outlined" style={{ textAlign: 'center', paddingBottom:'15px' }}>
            <TextField
              label="Username"
              size="small"
              id="standard-adornment-email"
              type={'text'}
              value={username}
              onBlur={handleUserNameExists}
              onChange={(e)=> setUsername(e.target.value)}
            />
          </FormControl>
          <span style={{
            color: 'red', textAlign:'left', paddingBottom:'15px'
          }}>{usernameError}</span>

          <FormControl required={true} fullWidth variant="outlined" style={{paddingBottom:'15px'}} >
            <TextField
              label="Email"
              size="small" 
              id="standard-adornment-email"
              type={'text'}
              value={email}
              onBlur={handleEmailExists}
              onChange={emailChange}
            />
          </FormControl>
          <span style={{
            color: 'red', textAlign:'left', paddingBottom:'15px'
          }}>{emailError}</span>
          
          <FormControl required={true} fullWidth variant="outlined" style={{ textAlign: 'center', paddingBottom:'15px' }}>
            <TextField
              label="Password"
              size="small"
              id="standard-adornment-password"
              type={'password'}
              value={password}
              onChange={passwordChange}
            />
          </FormControl>
          <br></br>
          <FormControl required={true} fullWidth variant="outlined" style={{ textAlign: 'center', paddingBottom:'15px' }}>
            <TextField
              label="Confirm Password"
              size="small"
              id="standard-adornment-password"
              type={'password'}
              value={cpassword}
              onChange={cpasswordChange}
            />
          </FormControl>
          <br></br>
          
          <Typography>Please select your profile picture</Typography>
          <label for="myFile">
          <img
          src={file ? file : profilePic || dummyProfile}
          class="rounded-full w-32 mb-4 mx-auto h-32"
          alt="Avatar"
          width={"100px"}
          height={"100px"}
          style={{borderRadius:'50px', cursor:'pointer'}}
          />
          </label>

            <div class="relative mb-6" style={{position:'relative'}}>
          <input type="file" id="myFile" class="hidden" hidden name="filename" accept="image/*" onChange={uploadProfilePic} placeholder="Saad"/>
          </div>

      
          
      <br></br>
          <span style={{
            fontWeight: 'bold',
            color: 'red',
          }}>{cpasswordError}</span>
          
        </Grid>
        <Grid md={1}></Grid>
          <Grid md={5}>
          <FormControl required={true} fullWidth  variant="outlined" style={{ textAlign: 'center', paddingBottom:'15px' }}>
            <TextField
              label="Mobile"
              size="small"
              id="standard-adornment-email"
              type={'number'}
              value={mobile}
              onChange={(e)=> setMobile(e.target.value)}
            />
          </FormControl>
          <span style={{
            color: 'red', textAlign:'left', paddingBottom:'15px'
          }}>{mobileError}</span>
          <FormControl required={true} fullWidth variant="outlined" style={{ textAlign: 'center', paddingBottom:'15px' }}>
          <TextField
              label="Street"
              size="small"
              id="standard-adornment-fname"
              type={'text'}
              value={street}
              onChange={streetChange}
            />
          </FormControl><br></br>

          <Autocomplete
      disablePortal
      id="combo-box-demo"
      options={countries}
      size='small'
      style={{paddingBottom:'15px'}}
      value={selectedCountry}
      onBlur={handleCountryChange}
      onChange={(e) => setStateDisable(false)}
      renderInput={(params) => <TextField {...params} label="Country" />}
     
    />
<Autocomplete
      disablePortal
      id="combo-box-demo"
      options={states}
      size='small'
      style={{paddingBottom:'15px'}}
      value={selectedState}
      disabled={stateDisable}
      onChange={(e) => setCityDisable(false)}
      onBlur={handleStateChange}
      renderInput={(params) => <TextField {...params} label="State" />}
     
    />
<Autocomplete
      disablePortal
      id="combo-box-demo"
      options={cities}
      size='small'
      style={{paddingBottom:'15px'}}
      value={selectedCity}
      disabled={cityDisable}
      onBlur={(e) => setSelectedCity(e.target.value)}
      renderInput={(params) => <TextField {...params} label="City" />}
    />  
          <FormControl fullWidth required={true} size="small" variant="outlined" style={{paddingBottom:'15px'}}>
        <InputLabel id="demo-simple-select-label">Role</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={role}
          label="Role"
          onChange={roleChange}
        >
          <MenuItem value={"HOST"}>HOST</MenuItem>
          <MenuItem value={"TENANT"}>TENANT</MenuItem>
        </Select>
      </FormControl>
          </Grid>
          </Grid>
          <Box textAlign='center' style={{paddingTop:'5px'}}>
            <Button variant="contained" style={{ backgroundColor:'#EB5757', color:'#fff' }} onClick={clickRegister} >&nbsp;Register</Button>
            <Typography>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Already have an account? <Button color="primary" onClick={clickLogin} >Sign In here</Button></Typography>
            </Box>
          
        
      
      </Box>
        </Card>
      <Snackbar
        style={{ whiteSpace: 'pre-wrap', width: '300px', top: '50%', bottom: '50%', left: '40%', right: '50%' }}
        autoHideDuration={3000}
        anchorOrigin={{
          vertical: "center",
          horizontal: "center"
        }}
        open={openSnack}
        onClose={handleSnackClose}
        message={snackMessage}
      />
    </React.Fragment>
  );
}