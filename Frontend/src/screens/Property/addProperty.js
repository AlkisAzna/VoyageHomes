import { FormControl, Grid, InputLabel, ListItemText, MenuItem, OutlinedInput, Select, Snackbar, TextField, FormLabel, FormGroup, Typography } from '@mui/material';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Checkbox from '@mui/material/Checkbox';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import Autocomplete, { createFilterOptions } from "@mui/material/Autocomplete";
import moment from 'moment';
import * as React from 'react';
import { Image } from 'react-bootstrap';
import { addProperty, getAllCitiesByCountry, getAllCountries, getAllStatesByCountry } from '../../util/apiCalls';
import Practice from './Practice';
export default function AddProperty({ addPropertyModal }) {
  const [propertyName, setPropertyName] = React.useState('');
  const [price, setPrice] = React.useState('');
  const [countries, setCountries] = React.useState([]);
  const [states, setStates] = React.useState([]);
  const [cities, setCities] = React.useState([]);
  const [stateDisable, setStateDisable] = React.useState(true);
  const [cityDisable, setCityDisable] = React.useState(true);
  const [selectedCountry, setSelectedCountry] = React.useState("");
  const [selectedState, setSelectedState] = React.useState("");
  const [selectedCity, setSelectedCity] = React.useState("");
  const [propertyType, setPropertyType] = React.useState("");
  const [roomType, setRoomType] = React.useState("");
  const [costPerDay, setCostPerDay] = React.useState("");
  const [floorAreaDesc, setFloorAreaDesc] = React.useState("");
  const [rentalRules, setRentalRules] = React.useState("");
  const [maxNoOfPersonsAllowed, setMaxNoOfPersonsAllowed] = React.useState("");
  const [noOfBeds, setNoOfBeds] = React.useState("");
  const [noOfBedrooms, setNoOfBedrooms] = React.useState("");
  const [noOfBathrooms, setNoOfBathrooms] = React.useState("");
  const [street, setStreet] = React.useState("");
  const [space, setSpace] = React.useState(false);
  const [wirelessInternet, setWirelessInternet] = React.useState(false);
  const [cooling, setCooling] = React.useState(false);
  const [heating, setHeating] = React.useState(false);
  const [kitchen, setKitchen] = React.useState(false);
  const [television, setTelevision] = React.useState(false);
  const [freeparking, setFreeparking] = React.useState(false);
  const [ac, setAc] = React.useState(false);
  const [washingMachine, setWashingMachine] = React.useState(false);
  const [hottub, setHottub] = React.useState(false);
  const workspaceNames = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"];
  const [selectNames, setSelectNames] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [fileArray, setFileArray] = React.useState([]);
  const [fileObj, setFileObj] = React.useState([]);
  const [snackMessage, setSnackMessage] = React.useState('');
  const [openSnack, setOpenSnack] = React.useState(false);
  const [practice, setPractice] = React.useState([]);
  const onPropertyImageChange = (e) => {
    if (e.target.files) {
      let files = e.target.files;
      let imgUrl = [];
      const imageArray = Array.from(e.target.files).map((file) =>
        imgUrl.push(URL.createObjectURL(file))
      );
      setFileObj(imgUrl);

      let arr = [];

      for (let i = 0; i < files.length; i++) {
        arr.push(files[i]);
      }
      setFileArray(arr);
    }
  }

  const handleSnackClose = () => {
    setOpenSnack(!openSnack);
  };
  const handlePropertyNameChange = (e) => {
    setPropertyName(e.target.value);
  };

  const propertyTypeChange = (event) => {
    setPropertyType(event.target.value);
  }

  const roomTypeChange = (event) => {
    setRoomType(event.target.value);
  }

  const costPerDayChange = (event) => {
    setCostPerDay(event.target.value);
  }

  const floorAreaDescChange = (event) => {
    setFloorAreaDesc(event.target.value);
  }

  const rentalRulesChange = (event) => {
    setRentalRules(event.target.value);
  }

  const handlePriceChange = (e) => {
    setPrice(e.target.value);
  };

  React.useEffect(() => {
    getAllCountries().then(resp => {
      console.log(resp);
      resp.json().then(data => {
        setCountries(data);
      })
    });
  }, []);

  const handleAvailableDaysChange = (event, obj) => {
    const {
      target: { value },
    } = event;
    setSelectNames(typeof value === 'string' ? value.split(',') : value);

  };

  const handleCountryChange = (e) => {
    if (e.target.value !== "") {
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
    if (e.target.value !== "") {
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





  const ITEM_HEIGHT = 48;
  const ITEM_PADDING_TOP = 8;
  const MenuProps = {
    PaperProps: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 250,
      },
    },
  };

  function addNewProperty() {
    
    console.log(fileArray);
    if (propertyName === "" || propertyName === undefined || space === "" || space === undefined ||
      selectedCountry === "" || selectedCountry === undefined || selectedState === "" || selectedState === undefined ||
      selectedCity === "" || selectedCity === undefined || street === "" || street === undefined ||
      propertyType === "" || propertyType === undefined || roomType === "" || roomType === undefined ||
      costPerDay === "" || costPerDay === undefined || floorAreaDesc === "" || floorAreaDesc === undefined ||
      rentalRules === "" || rentalRules === undefined || maxNoOfPersonsAllowed === "" || maxNoOfPersonsAllowed === undefined ||
      noOfBeds === "" || noOfBeds === undefined || noOfBedrooms === "" || noOfBedrooms === undefined ||
      noOfBathrooms === "" || noOfBathrooms === undefined || cooling === "" || cooling === undefined || wirelessInternet === "" || wirelessInternet === undefined ||
      heating === "" || heating === undefined || kitchen === "" || kitchen === undefined ||
      television === "" || television === undefined || freeparking === "" || freeparking === undefined ||
      ac === "" || ac === undefined || washingMachine === "" || washingMachine === undefined ||
      hottub === "" || hottub === undefined || fileArray === "" || fileArray === undefined || fileArray.length === 0 ||
      practice === undefined || practice.length === 0) {
      setSnackMessage('Fields cannot be blank');
      setOpenSnack(true);
    } else {



      practice.length> 0 && practice.forEach(each => { 
        if(each !==null && each !=="" && each !== undefined ){
          if(each.startDate !==null && each.startDate !=="" && each.startDate !== undefined){
            each.startDate = moment(each.startDate).format('DD/MM/YYYY');
          }
          if(each.endDate !==null && each.endDate !=="" && each.endDate !== undefined){
            each.endDate = moment(each.endDate).format('DD/MM/YYYY');
          }
        }
        
      });
      setLoading(true);
      const formData = new FormData();
      for (const file of fileArray)
        formData.append('images', file)

      formData.append('propertyData', JSON.stringify({
        type: propertyType,
        name: propertyName,
        space: space,
        roomType: roomType,
        costPerDay: costPerDay,
        floorAreaDesc: floorAreaDesc,
        rentalRules: rentalRules,
        maxNoOfPersonsAllowed: maxNoOfPersonsAllowed,
        noOfBeds: noOfBeds,
        noOfBedrooms: noOfBedrooms,
        noOfBathrooms: noOfBathrooms,
        cooling: cooling,
        heating: heating,
        kitchen: kitchen,
        television: television,
        freeparking: freeparking,
        ac: ac,
        washingMachine: washingMachine,
        wirelessInternet: wirelessInternet,
        hottub: hottub,
        street: street,
        city: selectedCity,
        state: selectedState,
        country: selectedCountry,
        hostId: localStorage.getItem('userId'),
        availableDays: practice
      }))

      console.log(JSON.stringify({
        type: propertyType,
        name: propertyName,
        space: space,
        roomType: roomType,
        costPerDay: costPerDay,
        floorAreaDesc: floorAreaDesc,
        rentalRules: rentalRules,
        maxNoOfPersonsAllowed: maxNoOfPersonsAllowed,
        noOfBeds: noOfBeds,
        noOfBedrooms: noOfBedrooms,
        noOfBathrooms: noOfBathrooms,
        cooling: cooling,
        heating: heating,
        kitchen: kitchen,
        television: television,
        freeparking: freeparking,
        ac: ac,
        washingMachine: washingMachine,
        wirelessInternet: wirelessInternet,
        hottub: hottub,
        street: street,
        city: selectedCity,
        state: selectedState,
        country: selectedCountry,
        hostId: localStorage.getItem('userId'),
        availableDays: practice
      }));
      addProperty(formData).then(resp => {
        console.log(resp);
        if (resp.status === 201) {
          console.log(resp);
          setSnackMessage('Property added successfully');
          setOpenSnack(true);
          addPropertyModal();
          setLoading(false);
        } else if (resp.status === 500) {

          resp.json().then(data => {
            alert(data.message);
            setSnackMessage(data.message);
            setOpenSnack(true);
            setLoading(false);
          })

        }



      }).catch(function (error) {
        setSnackMessage(error);
        setOpenSnack(true);
        setLoading(false);
      });
    }
  }
  return (
    <React.Fragment>
      <DialogContent>
        <Grid container >
          <Grid item xs={5}>
            <br></br>
            <FormControl required={true} fullWidth variant="outlined" style={{ textAlign: 'center', paddingBottom: '15px' }}>
              <TextField
                label="Name"
                size="small"
                id="standard-adornment-fname"
                type={'text'}
                value={propertyName}
                onChange={(e) => setPropertyName(e.target.value)}
              />
            </FormControl><br></br>
            <FormControl fullWidth required={true} size="small" variant="outlined" style={{ paddingBottom: '15px' }}>
              <InputLabel id="demo-simple-select-label">Property type</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={propertyType}
                label="Property type"
                onChange={propertyTypeChange}
              >
                <MenuItem value={"House"}>House</MenuItem>
                <MenuItem value={"Flat"}>Flat</MenuItem>
                <MenuItem value={"Bungalow"}>Bungalow</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth required={true} size="small" variant="outlined" style={{ paddingBottom: '15px' }}>
              <InputLabel id="demo-simple-select-label">Room type</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={roomType}
                label="Room type"
                onChange={roomTypeChange}
              >
                <MenuItem value={"Private Room"}>Private Room</MenuItem>
                <MenuItem value={"Shared Room"}>Shared Room</MenuItem>
                <MenuItem value={"Whole House"}>Whole House</MenuItem>
              </Select>
            </FormControl>
            <FormControl required={true} fullWidth variant="outlined" style={{ textAlign: 'center', paddingBottom: '15px' }}>
              <TextField
                label="Cost per day (&euro;)"
                size="small"
                id="standard-adornment-fname"
                type={'number'}
                value={costPerDay}
                onChange={(e) => setCostPerDay(e.target.value)}
              />
            </FormControl><br></br>

            <FormControl required={true} fullWidth variant="outlined" style={{ textAlign: 'center', paddingBottom: '15px' }}>
              <TextField
                label="Space (sq.mts)"
                size="small"
                id="standard-adornment-fname"
                type={'number'}
                value={space}
                onChange={(e) => setSpace(e.target.value)}
              />
            </FormControl><br></br>

            <FormControl required={true} fullWidth variant="outlined" style={{ textAlign: 'center', paddingBottom: '15px' }}>
              <TextField
                label="Floor area description"
                size="small"
                id="standard-adornment-email"
                type={'text'}
                rows={4}
                multiline
                value={floorAreaDesc}
                onChange={floorAreaDescChange}
              />
            </FormControl>
            <br></br>

            <FormControl required={true} fullWidth variant="outlined" style={{ textAlign: 'center', paddingBottom: '15px' }}>
              <TextField
                label="Rental Rules"
                size="small"
                id="standard-adornment-email"
                type={'text'}
                rows={4}
                multiline
                value={rentalRules}
                onChange={rentalRulesChange}
              />
            </FormControl>
            <br></br>
            <FormControl required={true} fullWidth variant="outlined" style={{ paddingBottom: '15px' }} >
              <TextField
                label="Number of persons allowed"
                size="small"
                id="standard-adornment-email"
                type={'number'}
                value={maxNoOfPersonsAllowed}
                onChange={(e) => setMaxNoOfPersonsAllowed(e.target.value)}
              />
            </FormControl>
            <br></br>
            <FormControl required={true} fullWidth variant="outlined" style={{ paddingBottom: '15px' }} >
              <TextField
                label="Number of beds"
                size="small"
                id="standard-adornment-email"
                type={'number'}
                value={noOfBeds}
                onChange={(e) => setNoOfBeds(e.target.value)}
              />
            </FormControl>

            <br></br>
            <FormControl required={true} fullWidth variant="outlined" style={{ paddingBottom: '15px' }} >
              <TextField
                label="Number of bedrooms"
                size="small"
                id="standard-adornment-email"
                type={'number'}
                value={noOfBedrooms}
                onChange={(e) => setNoOfBedrooms(e.target.value)}
              />
            </FormControl>
            <br></br>
            <FormControl required={true} fullWidth variant="outlined" style={{ paddingBottom: '15px' }} >
              <TextField
                label="Number of bathrooms"
                size="small"
                id="standard-adornment-email"
                type={'number'}
                value={noOfBathrooms}
                onChange={(e) => setNoOfBathrooms(e.target.value)}
              />
            </FormControl>

            <FormControl required={true} fullWidth variant="outlined" style={{ textAlign: 'center', paddingBottom: '15px' }}>
              <TextField
                label="Street"
                size="small"
                id="standard-adornment-fname"
                type={'text'}
                value={street}
                onChange={(e) => setStreet(e.target.value)}
              />
            </FormControl><br></br>

            <Autocomplete
              disablePortal
              id="combo-box-demo"
              options={countries}
              size='small'
              style={{ paddingBottom: '15px' }}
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
              style={{ paddingBottom: '15px' }}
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
              style={{ paddingBottom: '15px' }}
              value={selectedCity}
              disabled={cityDisable}
              onBlur={(e) => setSelectedCity(e.target.value)}
              renderInput={(params) => <TextField {...params} label="City" />}
            />
            <FormControl fullWidth size="small">
              <InputLabel id="demo-multiple-checkbox-label"  >Choose Available slots</InputLabel>
              <br></br><br></br>
          {
            <Practice setPractice={setPractice} practice={practice} />

          }
            </FormControl>






          </Grid>
          <Grid item xs={1}></Grid>
          <Grid item xs={6}>
            <br></br>
            <FormControl>
              <FormLabel id="demo-row-radio-buttons-group-label">Wireless Internet</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                value={wirelessInternet}
                onChange={(e) => setWirelessInternet(e.target.value)}
              >
                <FormControlLabel value={true} control={<Radio />} label="YES" />
                <FormControlLabel value={false} control={<Radio />} label="NO" />
              </RadioGroup>
            </FormControl>
            <br></br>
            <FormControl>
              <FormLabel id="demo-row-radio-buttons-group-label">Cooling</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                value={cooling}
                onChange={(e) => setCooling(e.target.value)}
              >
                <FormControlLabel value={true} control={<Radio />} label="YES" />
                <FormControlLabel value={false} control={<Radio />} label="NO" />
              </RadioGroup>
            </FormControl>
            <br></br>
            <FormControl>
              <FormLabel id="demo-row-radio-buttons-group-label">Heating</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                value={heating}
                onChange={(e) => setHeating(e.target.value)}
              >
                <FormControlLabel value={true} control={<Radio />} label="YES" />
                <FormControlLabel value={false} control={<Radio />} label="NO" />
              </RadioGroup>
            </FormControl>

            <br></br>
            <FormControl>
              <FormLabel id="demo-row-radio-buttons-group-label">Kitchen</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                value={kitchen}
                onChange={(e) => setKitchen(e.target.value)}
              >
                <FormControlLabel value={true} control={<Radio />} label="YES" />
                <FormControlLabel value={false} control={<Radio />} label="NO" />
              </RadioGroup>
            </FormControl>

            <br></br>
            <FormControl>
              <FormLabel id="demo-row-radio-buttons-group-label">Television</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                value={television}
                onChange={(e) => setTelevision(e.target.value)}
              >
                <FormControlLabel value={true} control={<Radio />} label="YES" />
                <FormControlLabel value={false} control={<Radio />} label="NO" />
              </RadioGroup>
            </FormControl>

            <br></br>
            <FormControl>
              <FormLabel id="demo-row-radio-buttons-group-label">Free Parking</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                value={freeparking}
                onChange={(e) => setFreeparking(e.target.value)}
              >
                <FormControlLabel value={true} control={<Radio />} label="YES" />
                <FormControlLabel value={false} control={<Radio />} label="NO" />
              </RadioGroup>
            </FormControl>

            <br></br>
            <FormControl>
              <FormLabel id="demo-row-radio-buttons-group-label">Air Conditioner</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                value={ac}
                onChange={(e) => setAc(e.target.value)}
              >
                <FormControlLabel value={true} control={<Radio />} label="YES" />
                <FormControlLabel value={false} control={<Radio />} label="NO" />
              </RadioGroup>
            </FormControl>

            <br></br>
            <FormControl>
              <FormLabel id="demo-row-radio-buttons-group-label">Washing Machine</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                value={washingMachine}
                onChange={(e) => setWashingMachine(e.target.value)}
              >
                <FormControlLabel value={true} control={<Radio />} label="YES" />
                <FormControlLabel value={false} control={<Radio />} label="NO" />
              </RadioGroup>
            </FormControl>

            <br></br>
            <FormControl>
              <FormLabel id="demo-row-radio-buttons-group-label">Hot Tub</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                value={hottub}
                onChange={(e) => setHottub(e.target.value)}
              >
                <FormControlLabel value={true} control={<Radio />} label="YES" />
                <FormControlLabel value={false} control={<Radio />} label="NO" />
              </RadioGroup>
            </FormControl>

            <br></br>
            <Typography>Property Pictures (Up to 4 Images)</Typography>
            <form>
              <div className="form-group multi-preview">
                {(fileObj || []).map(url => (
                  <img src={url} alt="..." width='100' height='100' />
                ))}
              </div>
              <div className="form-group">
                <input type="file" className="form-control" onChange={onPropertyImageChange} multiple />
              </div>
            </form >


            




          </Grid>









        </Grid>
      </DialogContent>
      <DialogActions align='center'>
        {
          loading ? (
            <CircularProgress color='error'/>
          ) : ""
        }
     
        <Button variant="contained" style={{ backgroundColor: "#b545a9" }} onClick={addNewProperty}>&nbsp;ADD PROPERTY</Button>
      </DialogActions>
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