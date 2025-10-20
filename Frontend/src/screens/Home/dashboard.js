import { Grid, Avatar, Snackbar, Pagination, List, ListItem } from '@mui/material';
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
import usePagination from "../../common/pagination";

import IconButton from '@mui/material/IconButton';
import { useTheme } from '@mui/material/styles'
import { getAllCitiesByCountry, getAllCountries, getAllMovies, getAllStatesByCountry, getMovieById, getRecommentationProperty, searchProperty } from '../../util/apiCalls';
import PropTypes from 'prop-types';
import { styled, withStyles } from '@mui/material/styles';
import { StarRounded } from '@mui/icons-material';

import { LazyLoadImage } from 'react-lazy-load-image-component';
import { useNavigate } from 'react-router-dom';
import { FormControl, TextField, Stack, Box } from '@mui/material';
import InputAdornment from "@mui/material/InputAdornment";
import Login from '../login/Login';
import Search from '../Search/Search';
import moment from 'moment';
export default function Home() {

  //This js is home page, contains static data

  const [value, setValue] = React.useState(1);
  const [countries, setCountries] = React.useState([]);
  const [states, setStates] = React.useState([]);
  const [cities, setCities] = React.useState([]);
  const [stateDisable, setStateDisable] = React.useState(true);
  const [cityDisable, setCityDisable] = React.useState(true);
  const [selectedCountry, setSelectedCountry] = React.useState("");
  const [selectedState, setSelectedState] = React.useState("");
  const [selectedCity, setSelectedCity] = React.useState("");
  const [selectedStartDate, setSelectedStartDate] = React.useState("");
  const [selectedEndDate, setSelectedEndDate] = React.useState("");
  const [selectedNoOfPersons, setSelectedNoOfPersons] = React.useState("");
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [openSnack, setOpenSnack] = React.useState(false);
  const [snackMessage, setSnackMessage] = React.useState('');
  const [isOpen, setIsOpen] = React.useState(false);
  const [sdate, setSDate] = React.useState('');
  const [edate, setEDate] = React.useState('');
  const [page, setPage] = React.useState(1);
  const [countAdults, setCountAdults] = React.useState(0)
  const [propertyData, setPropertyData] = React.useState("");
  const PER_PAGE = 10;

  const [propertyType, setPropertyType] = React.useState("");
  const [roomType, setRoomType] = React.useState("");
  const [rating, setRating] = React.useState(0);
  const [searchClicked, setSearchedClick] = React.useState(false);
  const [noOfBeds, setNoOfBeds] = React.useState("");
  const [noOfBedrooms, setNoOfBedrooms] = React.useState("");
  const [noOfBathrooms, setNoOfBathrooms] = React.useState("");
  const [wirelessInternet, setWirelessInternet] = React.useState(false);
  const [isCooling, setIsCooling] = React.useState(false);
  const [isHeating, setIsHeating] = React.useState(false);
  const [kitchen, setkitchen] = React.useState(false);
  const [television, setTelevision] = React.useState(false);
  const [freeparking, setFreeparking] = React.useState(false);
  const [isAc, setIsAc] = React.useState(false);
  const [isWashingMachine, setIsWashingMachine] = React.useState(false);
  const [isHottub, setHottub] = React.useState(false);

  const [propertyRecommendData, setPropertyRecommendData] = React.useState("");

  const [maxiPrice, setMaxPrice] = React.useState(0);
  const [miniPrice, setMinPrice] = React.useState(0);




  const count = Math.ceil(propertyData.length / PER_PAGE);
  const _DATA = usePagination(propertyData, PER_PAGE);

  const handleChange = (e, p) => {
    setPage(p);
    _DATA.jump(p);
  };


  const loginHandler = (value) => {
    setIsLoggedIn(value);
    if(value && localStorage.getItem('role') === 'tenant'){
      getRecommentationProperty(localStorage.getItem('userId')).then(resp => {
        console.log(resp.data);
           setPropertyRecommendData(resp.data);
      }).catch(error => {
      console.log("login user err " + error);
      });
    }
  }
  React.useEffect(() => {
    getLoggedInStatus();
    getAllCountries().then(resp => {
      console.log(resp);
      resp.json().then(data => {
        setCountries(data);
        
      })
    });
    
    if(localStorage.getItem('userId') && localStorage.getItem('role') === 'tenant'){
      getRecommentationProperty(localStorage.getItem('userId')).then(resp => {
        console.log(resp.data);
           setPropertyRecommendData(resp.data);
      }).catch(error => {
      console.log("login user err " + error);
      });
   
    }
 
  }, []);
  const muiTheme = useTheme()
  function toggleViewModal() {

    setIsOpen(!isOpen);
  }

  const handleSDateChange = (e) => {
    setSDate(e)
}

const handleEDateChange = (e) => {
  setEDate(e)
}


  const handleSnackClose = () => {
    setOpenSnack(!openSnack);
  };



  React.useEffect(() => {
    // searchProperty().then(resp => {
    //   console.log(resp);
    //   resp.json().then(data => {
    //       console.log(data);
    //       setPropertyData(data);
    //   });
    // }).catch(error => {
    //     console.log("login user err " + error);
    // });
  }, [])

  function getLoggedInStatus() {
    if (localStorage.getItem("email") !== "" && localStorage.getItem("email") !== undefined
      && localStorage.getItem("email") !== null) {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }
  }
  const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiDialog-paper': {
      padding: theme.spacing(2),
      minWidth: '1000px !important',
      height: '800px'
    },
    '& .MuiDialogActions-root': {
      padding: theme.spacing(1),
    },
  }));
  const BootstrapDialogForViewMovie = styled(Dialog)(({ theme }) => ({
    '& .MuiDialog-paper': {
      padding: theme.spacing(2),
      minWidth: '1200px !important',
      height: '900px'
    },
    '& .MuiDialogActions-root': {
      padding: theme.spacing(1),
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

  BootstrapDialogTitle.propTypes = {
    children: PropTypes.node,
    onClose: PropTypes.func.isRequired,
  };

  const filter = createFilterOptions();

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

  const submitSearch = () => {
    setSearchedClick(true);
    let data = "";
    console.log(selectedCountry, selectedState, selectedCity, selectedStartDate, selectedEndDate, selectedNoOfPersons);
    if(selectedCountry)
      data = data+"country="+selectedCountry+"&";
    if(selectedState)
      data = data+"state="+selectedState+"&";
    if(selectedCity)
      data = data+"city="+selectedCity+"&";
    if(selectedStartDate)
      data = data+"startDate="+moment(selectedStartDate).format('DD/MM/YYYY')+"&";
    if(selectedEndDate)
      data = data+"endDate="+moment(selectedEndDate).format('DD/MM/YYYY')+"&";
    if(selectedNoOfPersons)
      data = data+"maxNoOfPersonsAllowed="+selectedNoOfPersons+"&";

      if(propertyType)
        data = data+"type="+propertyType+"&";

      if(roomType)
        data = data+"roomType="+roomType+"&";
      if(rating)
        data = data+"overAllRating="+rating+"&";
       
      if(noOfBeds)
        data = data+"noOfBeds="+noOfBeds+"&";
      if(noOfBedrooms)
        data = data+"noOfBedrooms="+noOfBedrooms+"&";
      if(noOfBeds)
        data = data+"noOfBeds="+noOfBeds+"&";
      if(noOfBedrooms)
        data = data+"noOfBedrooms="+noOfBedrooms+"&";
      if(noOfBathrooms)
        data = data+"noOfBathrooms="+noOfBathrooms+"&";
      if(wirelessInternet)
        data = data+"wirelessInternet="+wirelessInternet+"&";
      if(isCooling)
        data = data+"cooling="+isCooling+"&";
      if(isHeating)
        data = data+"heating="+isHeating+"&";
      if(kitchen)
        data = data+"kitchen="+kitchen+"&";
      if(television)
        data = data+"television="+television+"&";
      if(freeparking)
        data = data+"freeparking="+freeparking+"&";
      if(isAc)
        data = data+"ac="+isAc+"&";
      if(isWashingMachine)
        data = data+"washingMachine="+isWashingMachine+"&";

      if(isHottub)
      data = data+"hottub="+isHottub+"&";
      
      if(miniPrice)
        data = data+"startcostRange="+miniPrice+"&";
      if(maxiPrice)
        data = data+"endcostRange="+maxiPrice+"&";
 
    if(localStorage.getItem('userId'))
      data = data+"userId="+localStorage.getItem('userId')+"&";
    
    searchProperty(data).then(resp => {
      console.log(resp);
      resp.json().then(data => {
          console.log(data);
          setPropertyData(data);
      });
    }).catch(error => {
        console.log("login user err " + error);
    });
  
  }

  const flatProps = {
    options: countries ? countries : "",
  };

  return (
    <React.Fragment>
      <Header loginHandler={loginHandler} />
      <br></br>

      <Grid container spacing={5}>
        <Grid item xs={
          (
            !localStorage.getItem("userId") ||
            localStorage.getItem("userId")==="" ||
          localStorage.getItem("userId")===undefined || 
          localStorage.getItem("userId") === null)
          ?6:12} >
          <Card style={{ padding:'30px', borderRadius:'15px', marginLeft:'20px'   }}>
            <Search setSelectedCountry={setSelectedCountry}
                    setSelectedState={setSelectedState}
                    setSelectedCity={setSelectedCity}
                    setSelectedStartDate={setSelectedStartDate}
                    setSelectedEndDate={setSelectedEndDate}
                    setSelectedNoOfPersons={setSelectedNoOfPersons}
                    submitSearch = {submitSearch}
                    setPropertyType={setPropertyType}
                    setRoomType={setRoomType}
                    setRating={setRating}
                    
                    setNoOfBeds={setNoOfBeds}
                    setNoOfBedrooms={setNoOfBedrooms}
                    setNoOfBathrooms={setNoOfBathrooms}
                    setWirelessInternet={setWirelessInternet}
                    setIsCooling={setIsCooling}
                    setIsHeating={setIsHeating}
                    setkitchen={setkitchen}
                    setTelevision={setTelevision}
                    setFreeparking={setFreeparking}
                    setIsAc={setIsAc}
                    setIsWashingMachine={setIsWashingMachine}
                    setHottub={setHottub}
                    propertyType={propertyType}
                    roomType={roomType}
                    rating={rating}
                    
                    noOfBeds={noOfBeds}
                    noOfBedrooms={noOfBedrooms}
                    noOfBathrooms={noOfBathrooms}
                    wirelessInternet={wirelessInternet}
                    isCooling={isCooling}
                    isHeating={isHeating}
                    kitchen={kitchen}
                    television={television}
                    freeparking={freeparking}
                    isAc={isAc}
                    isWashingMachine={isWashingMachine}
                    isHottub={isHottub}
                    setMaxPrice={setMaxPrice}
                    maxiPrice={maxiPrice}
                    setMinPrice={setMinPrice}
                    miniPrice={miniPrice}
                    selectedState={selectedState}
            />  
          </Card>
        </Grid>
        <Grid item xs={6}>
          {
            (
              !localStorage.getItem("userId") ||
              localStorage.getItem("userId") === "" || 
            localStorage.getItem("userId")===undefined || 
            localStorage.getItem("userId") === null) ?
            (
<Card style={{ padding:'50px', borderRadius:'15px', marginRight:'20px'}}>
              <Login isLoggedIn={loginHandler}/>


          </Card>
            ) : ""
          }
          
        </Grid>
      </Grid>


     


      {/* propertyData._embedded && propertyData._embedded.propertyResponseList && propertyData._embedded.propertyResponseList !== "" && propertyData._embedded.propertyResponseList !== undefined && propertyData._embedded.propertyResponseList !== null ? (
    propertyData._embedded.propertyResponseList.map((stay) => { */}
<Box padding="20px" alignSelf={"center"} justifyContent={'space-between'}>
{
propertyData && propertyData !== "" && propertyData !== undefined && propertyData !== null && _DATA && _DATA.currentData() && _DATA.currentData().length > 0 ? (
      <>
      <Pagination
        count={count}
        size="large"
        page={page}
        variant="outlined"
        shape="circular"
        color='secondary'
        onChange={handleChange}
        style={{justifyContent:"center",
        display:'flex'}}
      /><br></br></>
):""}
       <Grid container direction="row" rowSpacing={2} style={{ paddingLeft: '20px', paddingRight: '20px' }} spacing={{ xs: 2, md: 4 }} columns={{ xs: 4, sm: 8, md: 12 }}>
{
propertyData && propertyData !== "" && propertyData !== undefined && propertyData !== null && _DATA && _DATA.currentData() && _DATA.currentData().length > 0 ? (
  _DATA.currentData().map((stay) => {
        return (
          <Grid item xs={12} sm={6} lg={4} md={4}>
            <Card sx={{ border: 0, boxShadow: 0, background: 'unset', height: '100%', cursor:'pointer' }} onClick={()=>window.open("/house/"+stay.id+"?startDate="+moment(selectedStartDate ? selectedStartDate : new Date()).format('MM/DD/YYYY')+"&endDate="+moment(selectedEndDate?selectedEndDate: new Date()).format('MM/DD/YYYY')+"&noofguests="+selectedNoOfPersons,'_blank')}>
              <CardMedia>
                  {
                    stay.imagePath &&  stay.imagePath.length > 0 ?
                    (
      <LazyLoadImage src={ 
                  stay.imagePath[0].imagePath} alt={stay.name} width="100%" effect={'opacity'} style={{ borderRadius: '16px', aspectRatio: '394/267', objectFit: 'cover' }} />
                    ) :(
                      <LazyLoadImage src='https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Image_not_available.png/800px-Image_not_available.png' alt={stay.name} width="100%" effect={'opacity'} style={{ borderRadius: '16px', aspectRatio: '394/267', objectFit: 'cover' }} />
                    )
                  }
                
              </CardMedia>
              <CardContent sx={{ padding: 0, paddingTop: '0.5em' }}>
                <Box display={'flex'} justifyContent={'space-between'}>
                  <Box>
                    {stay.type && (
                      <Button variant="outlined" size={'small'} sx={{ fontSize: '0.7em', borderRadius: '20px', lineHeight: 1.3, textTransform: 'uppercase', fontWeight: 'bold', marginRight: '1em' }}>
                        {stay.type}
                      </Button>
                    )}
                    <Typography variant="body2" component="span" sx={{ opacity: 0.7 }}>
                      {stay.roomType + (stay.propertySpec.noOfBeds ? ' · ' + stay.propertySpec.noOfBeds + ' beds' : '')}
                    </Typography>
                    <Button variant="outlined" size={'small'} sx={{ fontSize: '0.7em', borderRadius: '20px', lineHeight: 1.3, textTransform: 'uppercase', fontWeight: 'bold', marginLeft: '1em' }}>
                      {stay.costPerDay }&euro; per day
                    </Button>
                  </Box>
                  <Stack direction="row" alignItems="center" gap={0.5}>
                    <StarRounded color="secondary" />
                    <Typography variant="body2" component="span">
                      {parseFloat(stay.overAllRating).toFixed(2)}
                    </Typography>
                  </Stack>
                </Box>

                <Typography gutterBottom variant="h6" component="p">
                  {stay.name}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        )
      })
      
     
) : (
    searchClicked ? <Typography style={{ color: 'red', padding:'10px' }}>No records found!</Typography> : ""
)
}
</Grid>
<Stack spacing={2}>
{
propertyData && propertyData !== "" && propertyData !== undefined && propertyData !== null && _DATA && _DATA.currentData() && _DATA.currentData().length > 0 ? (
      <>
      <Pagination
        count={count}
        size="large"
        page={page}
        variant="outlined"
        color='secondary'
        shape="circular"
        onChange={handleChange}
        style={{justifyContent:"center",
        display:'flex'}}
      /></>
      ):""}
      </Stack>
    </Box>
    <Box padding="20px" alignItems={'center'} >
  {
    propertyRecommendData && propertyRecommendData.length > 0  && localStorage.getItem("userId") && localStorage.getItem("role")==='tenant' ? 
    (
      <Typography sx={{marginBottom:10}} alignItems={'center'} variant="h6" fontWeight={700} component="span">
      Rcommended For you
   </Typography>
    ):""
  }
   
 
                    <Grid container direction="row" rowSpacing={2} style={{ paddingLeft: '20px', paddingRight: '20px' }} spacing={{ xs: 2, md: 4 }} columns={{ xs: 4, sm: 8, md: 12 }}>
 {
                propertyRecommendData && propertyRecommendData.length > 0 && 
                  localStorage.getItem("userId") 
                  ? 
                (
                    propertyRecommendData.map(stay => (
                       <Grid item xs={12} sm={6} lg={4} md={4}>
            <Card sx={{ border: 0, boxShadow: 0, background: 'unset', height: '100%', cursor:'pointer' }} onClick={()=>window.open("/house/"+stay.id+"?startDate="+moment(selectedStartDate ? selectedStartDate : new Date()).format('MM/DD/YYYY')+"&endDate="+moment(selectedEndDate?selectedEndDate: new Date()).format('MM/DD/YYYY')+"&noofguests="+selectedNoOfPersons,'_blank')}>
              <CardMedia>
                  {
                    stay.imagePath &&  stay.imagePath.length > 0 ?
                    (
      <LazyLoadImage src={ 
                  stay.imagePath[0].imagePath} alt={stay.name} width="100%" effect={'opacity'} style={{ borderRadius: '16px', aspectRatio: '394/267', objectFit: 'cover' }} />
                    ) :(
                      <LazyLoadImage src='https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Image_not_available.png/800px-Image_not_available.png' alt={stay.name} width="100%" effect={'opacity'} style={{ borderRadius: '16px', aspectRatio: '394/267', objectFit: 'cover' }} />
                    )
                  }
                
              </CardMedia>
              <CardContent sx={{ padding: 0, paddingTop: '0.5em' }}>
                <Box display={'flex'} justifyContent={'space-between'}>
                  <Box>
                    {stay.type && (
                      <Button variant="outlined" size={'small'} sx={{ fontSize: '0.7em', borderRadius: '20px', lineHeight: 1.3, textTransform: 'uppercase', fontWeight: 'bold', marginRight: '1em' }}>
                        {stay.type}
                      </Button>
                    )}
                    <Typography variant="body2" component="span" sx={{ opacity: 0.7 }}>
                      {stay.roomType + (stay.propertySpec.noOfBeds ? ' · ' + stay.propertySpec.noOfBeds + ' beds' : '')}
                    </Typography>
                    <Button variant="outlined" size={'small'} sx={{ fontSize: '0.7em', borderRadius: '20px', lineHeight: 1.3, textTransform: 'uppercase', fontWeight: 'bold', marginLeft: '1em' }}>
                      {stay.costPerDay }&euro; per day
                    </Button>
                  </Box>
                  <Stack direction="row" alignItems="center" gap={0.5}>
                    <StarRounded color="secondary" />
                    <Typography variant="body2" component="span">
                      
                      {parseFloat(stay.overAllRating).toFixed(1)}
                    </Typography>
                  </Stack>
                </Box>

                <Typography gutterBottom variant="h6" component="p">
                  {stay.name}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
                        
                    ))
                ):	""
             }</Grid>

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