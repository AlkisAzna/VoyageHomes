import { Grid, InputLabel, MenuItem, Select, Avatar, Snackbar } from '@mui/material';
import Autocomplete, { createFilterOptions } from "@mui/material/Autocomplete";

import * as React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import { DarkMode, LightMode, LocationOn, Add, Remove } from '@mui/icons-material'
import dayjs from 'dayjs';
import hexRgb from 'hex-rgb'
import { DesktopDatePicker } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import Typography from '@mui/material/Typography';
import Header from '../../common/header/Header';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import SendIcon from '@mui/icons-material/Send';
import IconButton from '@mui/material/IconButton';
import { useTheme } from '@mui/material/styles'
import { getAllCitiesByCountry, getAllCountries, getAllMovies, getAllStatesByCountry, getMovieById } from '../../util/apiCalls';
import PropTypes from 'prop-types';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { styled, withStyles } from '@mui/material/styles';
import TuneIcon from '@mui/icons-material/Tune';
import { FormControl, TextField, Stack, Box, Slider } from '@mui/material';
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";
import Login from '../login/Login';

import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';

export default function Search({
  setSelectedCountry, setSelectedState, setSelectedCity,
  setSelectedStartDate, setSelectedEndDate, setSelectedNoOfPersons
  , submitSearch, setPropertyType, setRoomType, setRating, setNoOfBeds,
  setNoOfBedrooms, setNoOfBathrooms, setWirelessInternet, setIsCooling, setIsHeating, setkitchen, setTelevision
  , setFreeparking, setIsAc, setIsWashingMachine, setHottub, propertyType, roomType, rating, noOfBeds, noOfBedrooms, noOfBathrooms, wirelessInternet,
  isCooling, isHeating,
  kitchen, television, freeparking, isAc, isWashingMachine, isHottub, setMaxPrice, maxiPrice, setMinPrice, miniPrice, selectedState


}) {

  //This js is home page, contains static data

  const [value, setValue] = React.useState(1);
  const [countries, setCountries] = React.useState([]);
  const [states, setStates] = React.useState([]);
  const [cities, setCities] = React.useState([]);
  const [stateDisable, setStateDisable] = React.useState(true);
  const [cityDisable, setCityDisable] = React.useState(true);
  const [selectedCountry, setSelectCountry] = React.useState("");

  const [selectedCity, setSelectCity] = React.useState("");
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [openSnack, setOpenSnack] = React.useState(false);
  const [snackMessage, setSnackMessage] = React.useState('');
  const [isOpen, setIsOpen] = React.useState(false);
  const [sdate, setSDate] = React.useState('');
  const [edate, setEDate] = React.useState('');
  const [countAdults, setCountAdults] = React.useState(0)
  // const [selectedState, setSelectState] = React.useState("");


  const loginHandler = (value) => {
    setIsLoggedIn(value);
  }
  React.useEffect(() => {
    getAllCountries().then(resp => {
      console.log(resp);
      resp.json().then(data => {
        setCountries(data);
      })
    });
  }, [value]);
  const muiTheme = useTheme()

  const handleSDateChange = (e) => {
    setSelectedStartDate(e);
    setSDate(e)
  }

  const handleEDateChange = (e) => {
    setSelectedEndDate(e);
    setEDate(e)
  }


  const handleSnackClose = () => {
    setOpenSnack(!openSnack);
  };



  React.useEffect(() => {

  }, [])



  const searchSubmitProperty = () => {
    if (sdate && !edate) {
      setSnackMessage("Please choose check out date");
      setOpenSnack(true);
      return false;
    }
    if (!sdate && edate) {
      setSnackMessage("Please choose check in date");
      setOpenSnack(true);
      return false;
    }
    submitSearch()
  }

  function minPrice(value) {
    return `${value}`;
  }

  function maxPrice(value) {
    return `${value}`;
  }

  const filter = createFilterOptions();

  const handleCountryChange = (e) => {
    if (e.target.value !== "") {
      setSelectCountry(e.target.value);
      setSelectedCountry(e.target.value);
      setSelectedCity("");
      setSelectedState("");

      setSelectCity("");
      // setSelectState("");
      getAllStatesByCountry(e.target.value).then(resp => {
        console.log(resp);
        resp.json().then(data => {
          setStates(data);
          setStateDisable(false);
          setCityDisable(true);

        })
      });
    } else {
      setSelectedCountry("");
      setSelectCountry("");
    }

  };

  const handleStateChange = (e) => {
    if (e.target.value !== "") {
      setSelectedCity("");
      setSelectCity("");
      setSelectedState(e.target.value);
      // setSelectState(e.target.value);
      getAllCitiesByCountry(selectedCountry, e.target.value).then(resp => {
        console.log(resp);
        resp.json().then(data => {
          setCities(data);
          setCityDisable(false);

        })
      });
    }

  };

  const handleCityChange = (e) => {
    if (e.target.value !== "") {
      setSelectedCity(e.target.value);
      setSelectCity(e.target.value);
    }
  };
  const flatProps = {
    options: countries ? countries : "",
  };


  const propertyTypeChange = (event) => {

    setPropertyType(event.target.value);


  }

  const roomTypeChange = (event) => {
    setRoomType(event.target.value);
  }

  const ratingChange = (event) => {
    setRating(event.target.value);
  }


  const handleWirelessInternet = (event) => {
    setWirelessInternet(event.target.checked);
  };

  const handleisCooling = (event) => {
    setIsCooling(event.target.checked);
  };
  const handleIsHeating = (event) => {
    setIsHeating(event.target.checked);
  };
  const handleKitchen = (event) => {
    setkitchen(event.target.checked);
  };

  const handleSetTelevision = (event) => {
    setTelevision(event.target.checked);
  };

  const handleSetFreeparking = (event) => {
    setFreeparking(event.target.checked);
  };

  const handleIsAc = (event) => {
    setIsAc(event.target.checked);
  };

  const handleIsWashingMachine = (event) => {
    setIsWashingMachine(event.target.checked);
  };

  const handleIsHottub = (event) => {
    setHottub(event.target.checked);
  };

  const handleMaxPrice = (event) => {
    setMaxPrice(event.target.value)
  }


  const handleMinPrice = (event) => {
    setMinPrice(event.target.value)
  }

  return (
    <React.Fragment>
      <div style={{ display: 'flex' }}>

        <Autocomplete
          disablePortal
          id="combo-box-demo"
          options={countries}
          //size='small'
          value={selectedCountry}
          sx={{ width: 400 }}
          onBlur={handleCountryChange}
          onChange={(e) => setStateDisable(false)}
          renderInput={(params) => <TextField {...params} label="Country" />}

        /> &nbsp;
        <Autocomplete
          disablePortal
          id="combo-box-demo"
          options={states}
          //size='small'
          value={selectedState}
          sx={{ width: 400 }}
          disabled={stateDisable}
          onChange={(e) => setCityDisable(false)}
          onBlur={handleStateChange}
          renderInput={(params) => <TextField {...params} label="State" />}

        /> &nbsp;

        <Autocomplete
          disablePortal
          id="combo-box-demo"
          options={cities}
          //size='small'
          value={selectedCity}
          sx={{ width: 400 }}
          disabled={cityDisable}
          onBlur={handleCityChange}
          renderInput={(params) => <TextField {...params} label="City" />}
        />
      </div>

      <br></br>
      <Stack direction="row" alignItems="center" gap={2} >
        <LocalizationProvider size="large" fullWidth dateAdapter={AdapterDateFns} style={{}}>
          <DesktopDatePicker
            label="Check In"
            fullWidth
            size="large"
            value={sdate}
            disablePast="true"
            onChange={handleSDateChange}
            renderInput={(params) => <TextField {...params} fullWidth error={false} size='small' />}
          /></LocalizationProvider>

        <LocalizationProvider size="large" fullWidth dateAdapter={AdapterDateFns} style={{}}>
          <DesktopDatePicker
            label="Check Out"
            fullWidth
            size="large"
            value={edate}
            disablePast="true"
            onChange={handleEDateChange}
            renderInput={(params) => <TextField {...params} error={false} fullWidth size='small' />}
          /></LocalizationProvider>
      </Stack>
      <br></br>

      <Stack direction="row" alignItems="center" gap={2} >
        <Typography>Number of Peoples: </Typography>
        <IconButton
          size="small"
          color="primary"
          aria-label="minus adults"
          onClick={(e) => {
            countAdults > 0 ? setSelectedNoOfPersons(countAdults - 1) : void 0
            countAdults > 0 ? setCountAdults(countAdults - 1) : void 0
          }}
          sx={{
            border: '1px solid rgba(' + Object.values(hexRgb(muiTheme.palette.primary.main)).slice(0, 3) + ', 0.8)',
            borderRadius: '4px',
          }}
        >

          <Remove />
        </IconButton>
        <Typography variant="body1" component="span">
          {countAdults}
        </Typography>
        <IconButton
          size="small"
          color="primary"
          aria-label="plus adults"
          onClick={(e) => {
            setSelectedNoOfPersons(countAdults + 1)
            setCountAdults(countAdults + 1)
          }}
          sx={{
            border: '1px solid rgba(' + Object.values(hexRgb(muiTheme.palette.primary.main)).slice(0, 3) + ', 0.8)',
            borderRadius: '4px',
          }}
        >
          <Add />
        </IconButton>
      </Stack>
      <br />

      <Accordion>
        <AccordionSummary
          expandIcon={<TuneIcon />}
          aria-controls="panel1a-content"
          id="panel1a-header"
        >
          <Typography>FILTERS</Typography>
        </AccordionSummary>


        <AccordionDetails>
          <Grid container >


            <Grid item xs={12} md={4}>

              <Box sx={{ width: "80%" }}>
                <Typography>Min Price</Typography>
                <Slider
                  aria-label="min price"
                  defaultValue={30}
                  step={100}
                  marks
                  min={0}
                  max={10000}
                  value={miniPrice}
                  onChange={handleMinPrice}
                  valueLabelDisplay="auto"
                  getAriaValueText={minPrice}
                  color="secondary"
                />
                <Typography>Max Price</Typography>
                <Slider
                  aria-label="max. price"
                  defaultValue={30}
                  valueLabelDisplay="auto"
                  getAriaValueText={maxPrice}
                  value={maxiPrice}
                  onChange={handleMaxPrice}

                  step={100}
                  marks
                  min={0}
                  max={10000}
                  color="secondary"
                />


              </Box>


            </Grid>
            <Grid item md={4}>

              <FormControl fullWidth size="small" variant="outlined" style={{ paddingBottom: '15px', width:'80%' }}>
                <InputLabel id="demo-simple-select-label">Property type</InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={propertyType}
                  label="Property type"
                  onChange={propertyTypeChange}
                >
                  <MenuItem value={"All"}>All</MenuItem>
                  <MenuItem value={"House"}>House</MenuItem>
                  <MenuItem value={"Flat"}>Flat</MenuItem>
                  <MenuItem value={"Bungalow"}>Bungalow</MenuItem>

                </Select>
              </FormControl>

            </Grid>
            <Grid item xs={4}>
              <FormControl fullWidth size="small" variant="outlined" style={{ paddingBottom: '15px', width:'80%' }}>
                <InputLabel id="demo-simple-select-label">Room type</InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={roomType}
                  label="Room type"
                  onChange={roomTypeChange}
                >
                  <MenuItem value={"All"}>All</MenuItem>
                  <MenuItem value={"Private Room"}>Private Room</MenuItem>
                  <MenuItem value={"Shared Room"}>Shared Room</MenuItem>
                  <MenuItem value={"Whole House"}>Whole House</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={3}>
              <FormControl fullWidth size="small" variant="outlined" style={{ paddingBottom: '15px', width:'80%' }}>
                <InputLabel id="demo-simple-select-label">Rating</InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  size='small'
                  value={rating}
                  label="Room type"
                  onChange={ratingChange}
                >
                  <MenuItem value={4}>4+</MenuItem>
                  <MenuItem value={3}>3+</MenuItem>
                  <MenuItem value={2}>2+</MenuItem>
                  <MenuItem value={1}>1+</MenuItem>
                  <MenuItem value={0}>0</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={3}>

              <FormControl variant="outlined" style={{ textAlign: 'center', paddingBottom: '15px', width:'90%' }}>
                <TextField
                  label="No of Beds"
                  size="small"
                  id="standard-adornment-fname"
                  type={'number'}
                  value={noOfBeds}
                  onChange={(e) => setNoOfBeds(e.target.value)}
                />
              </FormControl>
              </Grid>
              <Grid item xs={3}>
              <FormControl variant="outlined" style={{ textAlign: 'center', paddingBottom: '15px', width:'90%' }}>
                <TextField
                  label="No of Bedrooms"
                  size="small"
                  id="standard-adornment-fname"
                  type={'number'}
                  value={noOfBedrooms}
                  onChange={(e) => setNoOfBedrooms(e.target.value)}
                />
              </FormControl>

            </Grid>

            <Grid item xs={3}>

              <FormControl variant="outlined" style={{ textAlign: 'center', paddingBottom: '15px', width:'90%' }}>
                <TextField
                  label="No of Bathrooms"
                  size="small"
                  id="standard-adornment-fname"
                  type={'number'}
                  value={noOfBathrooms}
                  onChange={(e) => setNoOfBathrooms(e.target.value)}
                />

              </FormControl>

            </Grid>

            <Grid item xs={4}>
              <FormGroup>
                <FormControlLabel checked={wirelessInternet} onChange={handleWirelessInternet} control={<Checkbox />} label="Wi-fi" />
                <FormControlLabel checked={isCooling} onChange={handleisCooling} control={<Checkbox />} label="Cooling" />
                <FormControlLabel checked={isHeating} onChange={handleIsHeating} control={<Checkbox />} label="Heating" />
              </FormGroup>
            </Grid>

            <Grid item xs={4}>
              <FormGroup>
                <FormControlLabel checked={kitchen} onChange={handleKitchen} control={<Checkbox />} label="Kitchen" />
                <FormControlLabel checked={television} onChange={handleSetTelevision} control={<Checkbox />} label="Tv" />
                <FormControlLabel checked={freeparking} onChange={handleSetFreeparking} control={<Checkbox />} label="Parking" />
              </FormGroup>
            </Grid>


            <Grid item xs={4}>
              <FormGroup>
                <FormControlLabel checked={isAc} onChange={handleIsAc} control={<Checkbox />} label="AC" />
                <FormControlLabel checked={isHottub} onChange={handleIsHottub} control={<Checkbox />} label="Hot tub" />
                <FormControlLabel checked={isWashingMachine} onChange={handleIsWashingMachine} control={<Checkbox />} label="Wash machine" />
              </FormGroup>
            </Grid>


            
            

          </Grid>
        </AccordionDetails>
      </Accordion>
      <br/>

      <Box textAlign='center'>
        <Button variant='contained' size='large' style={{ alignItems: 'center', backgroundColor: '#EB5757', color: '#fff' }} onClick={searchSubmitProperty}><SearchIcon /> &nbsp;SEARCH</Button>
      </Box>
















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