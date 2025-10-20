
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ThumbUpAlt from '@mui/icons-material/ThumbUpAlt';
import * as React from 'react';
import { editUsers, getAllCitiesByCountry, getAllCountries, getAllStatesByCountry, getUser, isEmailAlreadyExists, isUserNameAlreadyExists } from '../../util/apiCalls';
import { FormControl, Grid, Input, InputLabel, MenuItem, Autocomplete,TextField, Select, Snackbar, Box } from '@mui/material';
import Header from '../../common/header/Header';
export default function Profile() {

  if(localStorage.getItem("userId")==="" || localStorage.getItem("userId") === null ||
  localStorage.getItem("userId") === undefined){
    window.location.replace("/")
  }

  //This js file is to edit user data and also it have all email/mobilenumber/password validations
  const [role, setRole] = React.useState("");
  const [profilePic, setProfilePic] = React.useState("");
  const [profileData, setProfileData]= React.useState("");
  const [openSnack, setOpenSnack] = React.useState(false);
  const [emailError, setEmailError] = React.useState('');
  const [mobileError, setMobileError] = React.useState('');
  const [cpasswordError, setcPasswordError] = React.useState('');
  const [invalidError, setInvalidError] = React.useState('');
  const [snackMessage, setSnackMessage] = React.useState('');
  const [usernameError, setUsernameError] = React.useState('');
  const passwordChange = (event) => {
    setPassword(event.target.value);
  }

  const cpasswordChange = (event) => {
    setCPassword(event.target.value);
  }

  const emailChange = (event) => {
    setEmail(event.target.value);
    if (!ValidateEmail(event.target.value)) {
      setEmailError('Enter valid Email!');
    } else {
      setEmailError('');
    }
  }

  const roleChange = (event) => {
    setRole(event.target.value);
  }
  const fnameChange = (event) => {
    setFName(event.target.value);
  }

  const lnameChange = (event) => {
    setLName(event.target.value);
  }

  function uploadProfilePic(e){
    setProfilePic(e.target.files[0]);
    setProfileData(URL.createObjectURL(e.target.files[0]))
  }

  //Whenever user clicked profile, below useEffect will trigger to fetch user data 
  React.useEffect(() => {

    getAllCountries().then(resp => {
      console.log(resp);
      resp.json().then(data => {
        setCountries(data);
      })
    });
    getUser(localStorage.getItem("userId")).then(resp => {
      resp.json().then(data => {
        console.log(data);
        setEmail(data.emailId);
        setFName(data.firstName);
        setLName(data.lastName);
        setRole(data.role);
        setPassword(data.password);
        setCPassword(data.password);
        setMobile(data.mobileNumber);
        setUsername(data.username);
        setStreet(data.street);
        setSelectedCity(data.city);
        setSelectedCountry(data.country);
        setSelectedState(data.state);
        setCityDisable(false);
        setStateDisable(false);
        setProfilePic('data:image/png;base64,' + data.profilePicture);
        console.log(data);

        getAllStatesByCountry(data.country).then(resp => {
          console.log(resp);
          resp.json().then(data => {
            setStates(data);
            
          })
        });

        getAllCitiesByCountry(data.country, data.state).then(resp => {
          console.log(resp);
          resp.json().then(data => {
            setCities(data);
            
          })
        });


      });
    }).catch(error => {
      console.log("login user err " + error);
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

  const streetChange = (event) => {
    setStreet(event.target.value);
  }

  //Whenever user clicked edit & save, below editUser will trigger to save edited user data
  const editUser = () => {
    if (email === "" || email === undefined || 
    //password === "" || password === undefined ||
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

      const formData = new FormData();
    formData.append('updateprofile', profilePic);
    formData.append('updateUserdata', JSON.stringify({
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
      editUsers(formData).then(resp => {
        console.log(resp);
        let data = resp.data;
          console.log(data);
          setSnackMessage('User updated successfully');
          setOpenSnack(true);

            localStorage.setItem("firstname", data.firstName);
            localStorage.setItem("lastname", data.lastName);
            localStorage.setItem("email", data.email);
            localStorage.setItem("userId", data.id);
            localStorage.setItem("role", data.role);
            localStorage.setItem("profilePicture", data.profilePicture);
      })
        .catch(error => {
          console.log("User update failed" + error);
          setSnackMessage(error);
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

  const [logButtonName, setlogButtonName] = React.useState("LOGIN");

  const handleSnackClose = () => {
    setOpenSnack(!openSnack);
  };
  const [username, setUsername] = React.useState("");
  const [mobile, setMobile] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [cpassword, setCPassword] = React.useState("");
  const [fname, setFName] = React.useState("");
  const [lname, setLName] = React.useState("");
  const [street, setStreet] = React.useState("");
  const [countries, setCountries] = React.useState([]);
  const [states, setStates] = React.useState([]);
  const [cities, setCities] = React.useState([]);
  const [stateDisable, setStateDisable] = React.useState(true);
  const [cityDisable, setCityDisable] = React.useState(true);
  const [selectedCountry, setSelectedCountry] = React.useState("");
  const [selectedState, setSelectedState] = React.useState("");
  const [selectedCity, setSelectedCity] = React.useState("");
  const dummyProfile="https://img.freepik.com/free-icon/user_318-159711.jpg";
  return (
    <React.Fragment>
      <Header />
      <Grid container>
        <Grid md={4}></Grid>
        <Grid md={4}>
        <Box textAlign={'center'}style={{border:'1px solid lightgrey', padding:'10px', borderRadius:'20px'}}>

<label for="myFile">

<img
src={profileData ? profileData : profilePic ||profilePic}    
class="rounded-full w-32 mb-4 mx-auto h-32"
alt="Avatar"
width={"100px"}
height={"100px"}
style={{borderRadius:'50px'}}
/>
</label>

<div class="relative mb-6" style={{position:'relative'}}>
<input type="file" id="myFile" class="hidden" hidden name="filename" accept="image/*" onChange={uploadProfilePic} placeholder="Saad"/>
</div>

<FormControl required={true} fullWidth  variant="standard" style={{ textAlign: 'center' }}>
<InputLabel htmlFor="standard-adornment-fname">First Name</InputLabel>
<Input
id="standard-adornment-fname"
type={'text'}
value={fname}
defaultValue={fname}
onChange={fnameChange}
/>
</FormControl><br></br>
<FormControl required={true} fullWidth  variant="standard" style={{ textAlign: 'center' }}>
<InputLabel htmlFor="standard-adornment-fname">Last Name</InputLabel>
<Input
id="standard-adornment-fname"
type={'text'}
value={lname}
defaultValue={lname}
onChange={lnameChange}
/>
</FormControl><br></br>
<FormControl required={true} fullWidth variant="standard" style={{ textAlign: 'center', paddingBottom:'15px' }}>
            <TextField
              label="Username"
              size="small"
              variant='standard'
              id="standard-adornment-email"
              type={'text'}
              value={username}
              onBlur={handleUserNameExists}
              onChange={(e)=> setUsername(e.target.value)}
            />
          </FormControl><br></br>
          

<FormControl required={true} fullWidth  variant="standard" style={{ textAlign: 'center' }}>
<InputLabel htmlFor="standard-adornment-email">Your Email</InputLabel>
<Input
id="standard-adornment-email"
type={'text'}
value={email}
defaultValue={email}
onChange={emailChange}
/>
</FormControl>
<span style={{
fontWeight: 'bold',
color: 'red',
}}>{emailError}</span>
<FormControl required={true} fullWidth  variant="standard" style={{ textAlign: 'center' }}>
<InputLabel htmlFor="standard-adornment-password">Your Password</InputLabel>
<Input
id="standard-adornment-password"
type={'password'}
value={password}
defaultValue={password}
onChange={passwordChange}
/>
</FormControl>
<br></br>
<FormControl required={true} fullWidth variant="standard" style={{ textAlign: 'center' }}>
<InputLabel htmlFor="standard-adornment-password">Your Confirm Password</InputLabel>
<Input
id="standard-adornment-password"
type={'password'}
value={cpassword}
defaultValue={cpassword}
onChange={cpasswordChange}
/>
</FormControl>
<span style={{
fontWeight: 'bold',
color: 'red',
}}>{cpasswordError}</span>

<span style={{
fontWeight: 'bold',
color: 'red',
}}>{mobileError}</span>
<br></br>
<FormControl required={true} fullWidth  variant="standard" style={{ textAlign: 'center', paddingBottom:'15px' }}>
            <TextField
              label="Mobile"
              size="small"
              variant='standard'
              id="standard-adornment-email"
              type={'number'}
              value={mobile}
              onChange={(e)=> setMobile(e.target.value)}
            />
          </FormControl>
          <br></br>

          <FormControl required={true} fullWidth variant="standard" style={{ textAlign: 'center', paddingBottom:'15px' }}>
          <TextField
              label="Street"
              size="small"
              variant='standard'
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
      renderInput={(params) => <TextField {...params} variant='standard' label="Country" />}
     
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
      renderInput={(params) => <TextField {...params} variant='standard' label="State" />}
     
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
      renderInput={(params) => <TextField {...params} variant='standard' label="City" />}
    />  


<FormControl fullWidth required={true}  variant="standard" style={{textAlign:'start'}}>
<InputLabel id="demo-simple-select-label">Role</InputLabel>
<Select
labelId="demo-simple-select-label"
id="demo-simple-select"
value={role}
label="Role"
onChange={roleChange}
>
<MenuItem value={"host"}>HOST</MenuItem>
<MenuItem value={"tenant"}>TENANT</MenuItem>
</Select>
</FormControl>
<br></br><br></br>
<Grid container justify="center">
<Button fullWidth variant="contained" onClick={editUser} style={{backgroundColor:'#EB5757', color:'#fff'}}>&nbsp;SAVE</Button>
</Grid>
</Box>
        </Grid>
        <Grid md={4}></Grid>
      </Grid>
      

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