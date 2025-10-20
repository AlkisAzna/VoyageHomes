import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MenuIcon from '@mui/icons-material/Menu';
import PersonRounded from '@mui/icons-material/PersonRounded';
import SpatialAudioOffIcon from '@mui/icons-material/SpatialAudioOff';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import CircularProgress from '@mui/material/CircularProgress';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { DesktopDatePicker } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { useParams, useSearchParams } from 'react-router-dom';
import { Avatar, Box, CardHeader, FormControl, TextField, Divider, Collapse, Grid, Snackbar, Rating } from '@mui/material';
import { useTheme } from '@mui/material/styles'
import hexRgb from 'hex-rgb'
import { Add, Remove } from '@mui/icons-material'
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import PropTypes from 'prop-types';
import * as React from 'react';
import { Image } from 'react-bootstrap';
import add from '../../assets/add.png';
import deletes from '../../assets/delete.png';
import edit from '../../assets/edit.png';
import Header from '../../common/header/Header';
import MicrowaveIcon from '@mui/icons-material/Microwave';
import PersonalVideoIcon from '@mui/icons-material/PersonalVideo';
import TwoWheelerIcon from '@mui/icons-material/TwoWheeler';
import SoupKitchenIcon from '@mui/icons-material/SoupKitchen';
import LocalLaundryServiceIcon from '@mui/icons-material/LocalLaundryService';
import WifiPasswordIcon from '@mui/icons-material/WifiPassword';
import HvacIcon from '@mui/icons-material/Hvac';
import AllInclusiveIcon from '@mui/icons-material/AllInclusive';
import { bookingByUserProperty, createMessgae, getAllMessageByTenantIdAndPropertyId, getMyProperty, getPropertyById, getPropertyNAslotsById, saveReview } from '../../util/apiCalls';
import AddProperty from './addProperty';
import EditProperty from './editProperty';
import { Container, CssBaseline, Stack } from '@mui/material'

import { StarRounded } from '@mui/icons-material';
import moment from 'moment';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import OpenStreetMaps from './OpenStreetMaps';


function srcset(image, width, height, rows = 1, cols = 1) {
    return {
        src: `${image}?w=${width * cols}&h=${height * rows}&fit=crop&auto=format`,
        srcSet: `${image}?w=${width * cols}&h=${height * rows
            }&fit=crop&auto=format&dpr=2 2x`,
    };
}


const ExpandMore = styled((props) => {
    const { expand, ...other } = props;
    return <IconButton {...other} />;
})(({ theme, expand }) => ({
    transform: !expand ? 'rotate(180deg)' : 'rotate(0deg)',
    marginLeft: 'auto',
    transition: theme.transitions.create('transform', {
        duration: theme.transitions.duration.shortest,
    }),
}));
export default function PropertyView() {
    const { houseId } = useParams();
    const [searchParams, setSearchParams] = useSearchParams();
    console.log(houseId);
    console.log(searchParams.get("startDate"));
    console.log(searchParams.get("endDate"));
    console.log(searchParams.get("noofguests"));
    const [loading, setLoading] = React.useState(true);
    const [isLoggedIn, setIsLoggedIn] = React.useState(false);
    const [openSnack, setOpenSnack] = React.useState(false);
    const [snackMessage, setSnackMessage] = React.useState('');

    const [isEditPropertyOpen, setIsEditPropertyOpen] = React.useState(false);
    const [isAddPropertysOpen, setIsAddPropertysOpen] = React.useState(false);
    const [isViewLessonOpen, setIsViewLessonOpen] = React.useState(false);
    const [isViewQuizOpen, setIsViewQuizOpen] = React.useState(false);
    const [value, setValue] = React.useState(1);
    const [propertyData, setPropertyData] = React.useState("");
    const [review, setReview] = React.useState("");
    const [rating, setRating] = React.useState("");
    const [applications, setApplications] = React.useState([]);
    const [isOpen, setIsOpen] = React.useState(false);
    const [selectedPropertyId, setSelectedPropertyId] = React.useState('');
    const [expanded, setExpanded] = React.useState(-1);
    const [message, setMessage] = React.useState('');
    const [messageList, setMessageList]  = React.useState([]);
    const [notAvailableDateList, setNotAvailableDateList]  = React.useState([]);

    const loginHandler = (value) => {
        setIsLoggedIn(value);
    }

    const handleExpandClick = () => {
        setExpanded(!expanded);
    };

    const shouldDisableDate= date => {
        return notAvailableDateList.includes(moment(date).format("MM/DD/YYYY"));
      }

    React.useEffect(() => {
       
        getPropertyById(houseId).then(resp => {
            console.log(resp);
            resp.json().then(data => {
                console.log(data);
                setPropertyData(data);
                setLoading(false);
            });

        }).catch(error => {
            console.log("login user err " + error);
        });

        getPropertyNAslotsById(houseId).then(resp => {
            console.log(resp);
            resp.json().then(data => {
                console.log(data);
                setNotAvailableDateList(data);

                setSDate(data.includes(moment(searchParams.get("startDate")).format("MM/DD/YYYY")) ? "":searchParams.get("startDate"));
                setEDate(data.includes(moment(searchParams.get("endDate")).format("MM/DD/YYYY")) ? "":searchParams.get("endDate"));
            });

        }).catch(error => {
            console.log("login user err " + error);
        });

        if(localStorage.getItem('role')==="tenant") {
            getAllMessageByTenantIdAndPropertyId(houseId, localStorage.getItem('userId')).then(resp => {
                console.log(resp);
                    console.log(resp.data);
                    setMessageList(resp.data);
    
            }).catch(error => {
                 
                console.log("login user err " + error);
                 
            });
        }
       
    }, [])


    const handleSnackClose = () => {
        setOpenSnack(!openSnack);
    };




    const DialogAddSlot = styled(Dialog)(({ theme }) => ({
        '& .MuiDialog-paper': {
            padding: theme.spacing(2),
            minWidth: '1000px !important',
            height: '500px'
        },
        '& .MuiDialogActions-root': {
            padding: theme.spacing(1),
        },
    }));

    const DialogViewLesson = styled(Dialog)(({ theme }) => ({
        '& .MuiDialog-paper': {
            padding: theme.spacing(2),
            minWidth: '1000px !important',
            height: '700px'
        },
        '& .MuiDialogActions-root': {
            padding: theme.spacing(1),
        },
    }));

    const DialogLogin = styled(Dialog)(({ theme }) => ({
        '& .MuiDialog-paper': {
            minWidth: '600px !important',
            height: '300px',
            overflowY: 'none'
        },
        '& .MuiDialogActions-root': {
            padding: theme.spacing(1),
            overflowY: 'none'
        },
    }));
    const DialogForViewPropertyDetails = styled(Dialog)(({ theme }) => ({
        '& .MuiDialog-paper': {
            padding: theme.spacing(2),
            minWidth: '800px !important',
            height: '500px'
        },
        '& .MuiDialogActions-root': {
            padding: theme.spacing(1),
        },
    }));
    const DialogTitleForModal = (props) => {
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


    DialogTitleForModal.propTypes = {
        children: PropTypes.node,
        onClose: PropTypes.func.isRequired,
    };

    const sendMessage = () => {
        if(message !== null && message !== undefined && message !=="" ) {
            createMessgae(localStorage.getItem('userId'), propertyData.user.id, propertyData.id, message). 
            then(resp => {
                setMessage("");
                if(localStorage.getItem('role')==="tenant") {
                    getAllMessageByTenantIdAndPropertyId(houseId, localStorage.getItem('userId')).then(resp => {
                        console.log(resp);
                            console.log(resp.data);
                            setMessageList(resp.data);
            
                    }).catch(error => {
                        console.log("login user err " + error);
                    });
                }
    
            }).catch(error => {
                console.log("login user err " + error);
            });
        }
       
    }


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

    const addReview = () => {
        saveReview(rating, review, houseId).then(resp => {
            console.log(resp);
            getPropertyById(houseId).then(resp => {
                console.log(resp);
                resp.json().then(data => {
                    console.log(data);
                    setPropertyData(data);
                });

            }).catch(error => {
                console.log("login user err " + error);
            });

        }).catch(error => {
            console.log("login user err " + error);
        });
    }
    const [sdate, setSDate] = React.useState("");
    const [edate, setEDate] = React.useState("");
    const [countAdults, setCountAdults] = React.useState(searchParams.get("noofguests") ? searchParams.get("noofguests") : 0)
    const [selectedNoOfPersons, setSelectedNoOfPersons] = React.useState("");
    const [selectedStartDate, setSelectedStartDate] = React.useState("");
    const [selectedEndDate, setSelectedEndDate] = React.useState("");
    const muiTheme = useTheme()


    const handleSDateChange = (e) => {
        setSelectedStartDate(e);
        setSDate(e)
    }

    const handleEDateChange = (e) => {
        setSelectedEndDate(e);
        setEDate(e)
    }


    const createBooking = () => {

        if(sdate ===null || sdate ==="" || sdate === undefined ||
        edate ===null || edate ==="" || edate === undefined ||
        countAdults ===null || countAdults ==="" || countAdults === undefined ||
        countAdults===0){
            setSnackMessage("Fields cannot be blank");
            setOpenSnack(true);
        } else {
            const startDate = moment(sdate).format('DD/MM/YYYY')
            const endDate = moment(edate).format('DD/MM/YYYY')
    
            bookingByUserProperty(propertyData.id, startDate,
                endDate, countAdults
            ).then(resp => {
                setSnackMessage("Your reservation successfull \n CHECK-IN : "+startDate+ "\n CHECK-OUT : "+ endDate);
                setOpenSnack(true);
                console.log(resp);
       
                }).catch(error => {
                    console.log(error);
                    setSnackMessage(error.response.data.message);
                    setOpenSnack(true);
                    console.log("login user err " + error);
                });
             
        }
    }


    return (
        <React.Fragment>
            <Header loginHandler={loginHandler} />
            <br></br>

            {(propertyData ? (
                <>
                    <Grid container direction="row" rowSpacing={2} style={{ paddingLeft: '20px', paddingRight: '20px' }} spacing={{ xs: 2, md: 4 }} columns={{ xs: 4, sm: 8, md: 12 }}>

                        {propertyData && propertyData !== "" && propertyData !== undefined && propertyData.propertyName !== null ? (

                            <Grid item xs={12} sm={12} lg={12} md={12}>
                                <Grid container>
                                    <Grid md={1}></Grid>
                                    <Grid md={10}><br></br>
                                        <Typography gutterBottom variant="h5" fontWeight={700} component="p">
                                            {propertyData.name} </Typography>
                                    </Grid>
                                    <Grid md={1}></Grid>
                                    <Grid md={1}></Grid>
                                    <Grid md={10}>
                                    <div style={{ display: 'flex' }}>
                                    <LocationOnIcon sx={{ fill: 'red', marginTop: '-5px' }} />
                                    <Typography variant="body2" component="span" sx={{ opacity: 0.7, fontSize: '0.8em', borderRadius: '20px', lineHeight: 1.1, marginRight: '1em' }}>
                                        {propertyData.city + "," + propertyData.state + "," + propertyData.country}
                                    </Typography>
                                </div>
                                    </Grid>
                                    <Grid md={1}></Grid>
                                </Grid>



                                
                                <Grid container >
                                    <Grid md={1}></Grid>
                                    <Grid md={10}><br></br>
                                        <Card style={{ borderRadius: '20px', height: '500px' }}>
                                            <ImageList
                                                sx={{
                                                    width: '100%',
                                                    height: '500px',

                                                    margin: 0,
                                                    // Promote the list into its own layer in Chrome. This costs memory, but helps keeping high FPS.
                                                    transform: 'translateZ(0)',
                                                }}

                                            >
                                                {propertyData.imagePath.map((item) => {
                                                    const cols = item.featured ? 2 : 1;
                                                    const rows = item.featured ? 2 : 1;

                                                    return (
                                                        <ImageListItem key={item.imagePath} cols={cols} rows={rows} style={{ height: '248px', objectFit: 'contain' }}>
                                                            <img
                                                                {...srcset(item.imagePath, '100%', '100%', rows, cols)}
                                                                alt={item.title}
                                                                loading="lazy"
                                                                style={{
                                                                    objectFit: 'cover', alignItems: 'stretch',
                                                                    overflow: 'hidden', transform: 'translateZ(0)',
                                                                }}
                                                            />

                                                        </ImageListItem>
                                                    );
                                                })}
                                            </ImageList>


                                        </Card>
                                    </Grid>
                                    <Grid md={1}></Grid>
                                </Grid>
                                <br></br>

                                <Grid container rowSpacing={1} columnSpacing={{ xs: 12, sm: 12, md: 12 }} >
                                    <Grid item md={1}></Grid>
                                    <Grid item md={10}><br></br>
                                    <Grid container>
                                        <Grid item md={7}>
                                        <Box display={'flex'} justifyContent={'space-between'} >
                                            <Grid item md={9}>
                                                <Typography gutterBottom variant="h6" fontWeight={700} component="p">
                                                    House hosted by {propertyData.user.firstName} {propertyData.user.lastName}


                                                </Typography>
                                                <Typography variant="body2" component="span" sx={{ opacity: 0.7, fontSize: '0.8em', borderRadius: '20px', lineHeight: 1.1, marginRight: '1em' }}>
                                                    {propertyData.propertySpec.maxNoOfPersonsAllowed + "+ Guests," + propertyData.propertySpec.noOfBeds + " Beds," + propertyData.propertySpec.noOfBedrooms + " Bedrooms," + propertyData.propertySpec.noOfBathrooms + "  Bathrooms"}
                                                </Typography>
                                            </Grid>
                                            <Grid item md={3}>
                                                {
                                                    propertyData.user.profilePicture ? (
                                                        <Avatar src={propertyData.user.profilePicture} sx={{ width: 80, height: 80 }}>
                                                            <img height={80} width={80} src={'data:image/png;base64,' + propertyData.user.profilePicture} />
                                                        </Avatar>
                                                    ) : (
                                                        <Avatar src={propertyData.user.firstName}>
                                                        </Avatar>
                                                    )
                                                }
                                            </Grid>


                                        </Box><br></br>
                                        <Divider />
                                        <br></br>
                                        <Typography variant="body2" component="span" sx={{ opacity: 0.7, fontSize: '0.9rem', marginRight: '1em' }}>
                                            {propertyData.floorAreaDesc}
                                        </Typography>
                                        <br></br><br></br>
                                        <Divider />
                                        <br></br>

                                        <Typography gutterBottom variant="h6" fontWeight={700} component="p">
                                            What this place offers:

                                        </Typography>
                                        <Grid container>
                                            <Grid md={6}>
                                                {
                                                    propertyData.propertySpec.heating ?
                                                        (
                                                            <div style={{ display: 'flex' }}>
                                                                <MicrowaveIcon /> &nbsp; <Typography gutterBottom variant="body" fontWeight={500} component="p" >
                                                                    Heater
                                                                </Typography></div>
                                                        ) : (
                                                            <div style={{ display: 'flex' }}>
                                                                <MicrowaveIcon />&nbsp; <Typography gutterBottom variant="body" fontWeight={500} component="p" sx={{ textDecoration: "line-through", }}>
                                                                    Heater
                                                                </Typography></div>
                                                        )

                                                }
                                                {
                                                    propertyData.propertySpec.cooling ?
                                                        (
                                                            <div style={{ display: 'flex' }}>
                                                                <AllInclusiveIcon />&nbsp;  <Typography gutterBottom variant="body" fontWeight={500} component="p" >
                                                                    Cooling
                                                                </Typography></div>
                                                        ) : (
                                                            <div style={{ display: 'flex' }}>
                                                                <AllInclusiveIcon />&nbsp; <Typography gutterBottom variant="body" fontWeight={500} component="p" sx={{ textDecoration: "line-through", }}>
                                                                    Cooling
                                                                </Typography></div>
                                                        )

                                                }
                                                {
                                                    propertyData.propertySpec.ac ?
                                                        (
                                                            <div style={{ display: 'flex' }}>
                                                                <HvacIcon /> &nbsp; <Typography gutterBottom variant="body" fontWeight={500} component="p" >
                                                                    Air Conditioner
                                                                </Typography></div>
                                                        ) : (
                                                            <div style={{ display: 'flex' }}>
                                                                <HvacIcon />&nbsp; <Typography gutterBottom variant="body" fontWeight={500} component="p" sx={{ textDecoration: "line-through", }}>
                                                                    Air Conditioner
                                                                </Typography></div>
                                                        )

                                                }
                                                {
                                                    propertyData.propertySpec.washingMachine ?
                                                        (
                                                            <div style={{ display: 'flex' }}>
                                                                <LocalLaundryServiceIcon /> &nbsp; <Typography gutterBottom variant="body" fontWeight={500} component="p" >
                                                                    Washing Machine
                                                                </Typography></div>
                                                        ) : (
                                                            <div style={{ display: 'flex' }}>
                                                                <LocalLaundryServiceIcon />&nbsp; <Typography gutterBottom variant="body" fontWeight={500} component="p" sx={{ textDecoration: "line-through", }}>
                                                                    Washing Machine
                                                                </Typography></div>
                                                        )

                                                }
                                            </Grid>
                                            <Grid md={6}>
                                                {
                                                    propertyData.propertySpec.wirelessInternet ?
                                                        (
                                                            <div style={{ display: 'flex' }}>
                                                                <WifiPasswordIcon /> &nbsp; <Typography gutterBottom variant="body" fontWeight={500} component="p" >
                                                                    Wifi
                                                                </Typography></div>
                                                        ) : (
                                                            <div style={{ display: 'flex' }}>
                                                                <WifiPasswordIcon /> &nbsp;<Typography gutterBottom variant="body" fontWeight={500} component="p" sx={{ textDecoration: "line-through", }}>
                                                                    Wifi
                                                                </Typography></div>
                                                        )

                                                }
                                                {
                                                    propertyData.propertySpec.kitchen ?
                                                        (
                                                            <div style={{ display: 'flex' }}>
                                                                <SoupKitchenIcon /> &nbsp; <Typography gutterBottom variant="body" fontWeight={500} component="p" >
                                                                    Kitchen
                                                                </Typography></div>
                                                        ) : (
                                                            <div style={{ display: 'flex' }}>
                                                                <SoupKitchenIcon /> &nbsp;<Typography gutterBottom variant="body" fontWeight={500} component="p" sx={{ textDecoration: "line-through", }}>
                                                                    Kitchen
                                                                </Typography></div>
                                                        )

                                                }
                                                {
                                                    propertyData.propertySpec.television ?
                                                        (
                                                            <div style={{ display: 'flex' }}>
                                                                <PersonalVideoIcon />&nbsp;  <Typography gutterBottom variant="body" fontWeight={500} component="p" >
                                                                    Television
                                                                </Typography></div>
                                                        ) : (
                                                            <div style={{ display: 'flex' }}>
                                                                <PersonalVideoIcon />&nbsp; <Typography gutterBottom variant="body" fontWeight={500} component="p" sx={{ textDecoration: "line-through", }}>
                                                                    Television
                                                                </Typography></div>
                                                        )

                                                }
                                                {
                                                    propertyData.propertySpec.freeparking ?
                                                        (
                                                            <div style={{ display: 'flex' }}>
                                                                <TwoWheelerIcon />&nbsp;  <Typography gutterBottom variant="body" fontWeight={500} component="p" >
                                                                    Free parking
                                                                </Typography></div>
                                                        ) : (
                                                            <div style={{ display: 'flex' }}>
                                                                <TwoWheelerIcon /> <Typography gutterBottom variant="body" fontWeight={500} component="p" sx={{ textDecoration: "line-through", }}>
                                                                    Free parking
                                                                </Typography></div>
                                                        )

                                                }
                                            </Grid>
                                        </Grid>
                                        </Grid>
                                        <Grid md={5}>
                                            {
                                                localStorage.getItem("role")==="tenant" ?
                                                (
<Card style={{padding:'10px', margin:'30px'}} sx={{ boxShadow: 10 }}>
                                        <Stack direction="column" alignItems="center" gap={2} >
                                                <br/>
                                            <LocalizationProvider size="large" fullWidth dateAdapter={AdapterDateFns} style={{}}>
                                                <DesktopDatePicker
                                                    label="Check In"
                                                    fullWidth
                                                    size="small"
                                                    shouldDisableDate={shouldDisableDate}
                                                    value={sdate}
                                                    disablePast="true"
                                                    onChange={handleSDateChange}
                                                    renderInput={(params) => <TextField {...params} error={false} size='small'  />}
                                                /></LocalizationProvider>
                                       
                                            <LocalizationProvider size="large" fullWidth dateAdapter={AdapterDateFns} style={{}}>
                                                <DesktopDatePicker
                                                    label="Check Out"
                                                    fullWidth
                                                    minDate={sdate}
                                                    shouldDisableDate={shouldDisableDate}
                                                    size="small"
                                                    value={edate}
                                                    disablePast="true"
                                                    onChange={handleEDateChange}
                                                    renderInput={(params) => <TextField {...params} error={false} size='small' />}
                                                /></LocalizationProvider>
                                       
                                            <Typography>Number of Peoples: </Typography>
                                            <Stack direction={"row"} gap={2} alignItems="center">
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
                                            <Typography variant="body1" component="span" width={"100%"}>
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

                                        <Button fullWidth sx={{ fontSize: '0.9em',  textTransform: 'uppercase', fontWeight: 'bold', background: 'linear-gradient(to right,#E61E4D 0%,#E31C5F 50%,#D70466 100%)', color: '#fff' }}
                                            onClick={createBooking}
                                        >
                                            RESERVE

                                        </Button>
                                        </Stack> 
                                        </Card>
                                                ):""
                                            }
                                            
                                            </Grid>      
                                        </Grid>

                                        <br></br><br></br>
                                        <Grid container>
                                            <Grid md={12}>
                                                <OpenStreetMaps
                                                    street={propertyData.street}
                                                    city={propertyData.city}
                                                    state={propertyData.state}
                                                    country={propertyData.country}
                                                />
                                            </Grid>
                                        </Grid>


                                        <br></br>
                                    {
                                        localStorage.getItem('role')==="tenant" ? 
                                        (
                                            <>
                                            
                                            <Typography gutterBottom variant="h5" fontWeight={700} component="p">
                                            Chat with Host:
                                        </Typography>
                                        <Card style={{minHeight:'200px', maxHeight:'500px', overflow:'auto'}}>
                                        <FormControl required={true} fullWidth variant="outlined" style={{ textAlign: 'center', paddingBottom: '15px', padding:'20px' }}>
              <TextField
                label="Enter your message"
                size="small"
                id="standard-adornment-email"
                type={'text'}
                rows={4}
                multiline
                value={message}
                onChange={(e)=> setMessage(e.target.value)}
              />
            </FormControl>   
            <Button sx={{ fontSize: '0.9em',  textTransform: 'uppercase', fontWeight: 'bold', background: 'linear-gradient(to right,#E61E4D 0%,#E31C5F 50%,#D70466 100%)', color: '#fff', marginLeft:'20px'}}
             onClick={sendMessage}>&nbsp;SEND</Button>

             <br></br>
             <div>
             {
                messageList && messageList.length > 0 ? 
                (
                    messageList.map(me => (
                        <Box style={{padding:'20px', width:'80%'}}>
                        <Stack direction={"row"} gap={1} alignItems="center">
                        {
                        me.from.profilePicture ? (
                            <Avatar src={me.from.profilePicture} sx={{ width: 40, height: 40 }}>
                                <img height={40} width={40} src={'data:image/png;base64,' + me.from.profilePicture} />
                            </Avatar>
                        ) : (
                            <Avatar src={me.from.firstName}>
                            </Avatar>
                        )
                        }
                        <Typography variant='body1' style={{fontWeight:'600'}}>{me.from.firstName} {me.from.lastName}</Typography>
                        <Typography variant='subtitle1' style={{opacity:'0.4'}}> {moment(me.createdAt).format('DD/MM/YYYY hh:mm a')}</Typography>
                        </Stack>

                        <Typography variant='subtitle1' style={{marginLeft:'50px', opacity:'0.8', fontStyle: 'italic'}}>{me.message}</Typography>

                        </Box>
                        
                    ))
                ):""
             }
             </div>
      
                                        </Card></>
                                        ):""
                                    }
                                        
                                        <br></br>

                                        <Typography gutterBottom variant="h5" fontWeight={700} component="p">
                                            Reviews:
                                        </Typography>
                                        {
                                            localStorage.getItem('role')==="tenant" ?
                                            (
                                                <>
                                                <Box style={{ border: '1px solid lightgrey', padding: '10px', borderRadius: '20px' }}>
                                            <Typography gutterBottom variant="p" fontWeight={700} component="p">
                                                Add your review:
                                            </Typography>
                                            <Rating value={rating} onChange={(e) => setRating(e.target.value)}></Rating>
                                            <br></br>
                                            <FormControl required={true} fullWidth variant="outlined" style={{ textAlign: 'center', paddingBottom: '15px' }}>
                                                <TextField
                                                    label="Reviews"
                                                    size="small"
                                                    id="standard-adornment-email"
                                                    type={'text'}
                                                    rows={4}
                                                    multiline
                                                    value={review}
                                                    onChange={(e) => setReview(e.target.value)}
                                                />
                                            </FormControl>
                                            <Button variant='contained' style={{ backgroundColor: '#EB5757', color: '#fff' }} onClick={addReview}>SUBMIT</Button>
                                        </Box>
                                        <br></br>
                                        </>
                                            ):""
                                        }
                                        
                                        <Grid container>
                                            <Grid md={12}>
                                                <Rating value={propertyData.overAllRating}/>
                                                {
                                                    propertyData.ratings && propertyData.ratings.length > 0 ?
                                                        (
                                                            propertyData.ratings.map(each => (
                                                                <>



                                                                    <br></br>
                                                                    <Typography gutterBottom variant="body" fontWeight={700} component="p">
                                                                        <Box style={{ display: 'flex' }}>
                                                                            <Avatar src={each.user.profilePicture} style={{ width: '30px', height: '30px' }}></Avatar>
                                                                            &nbsp;{each.user.firstName} {each.user.lastName}
                                                                        </Box>

                                                                    </Typography>
                                                                    <Typography gutterBottom variant="subtitle1" marginLeft={'30px'} marginTop={'-10px'} sx={{ opacity: 0.7, fontSize: '0.9rem', marginRight: '1em' }} component="p">
                                                                        {each.review}
                                                                    </Typography>
                                                                    <Divider />
                                                                </>
                                                            ))
                                                        ) :
                                                        (
                                                            <p style={{ color: 'red' }}>No reviews yet!</p>

                                                        )
                                                }

                                            </Grid>
                                        </Grid>

                                    </Grid>
                                    <Grid item md={1}></Grid>

                                </Grid>



                                {/* <Card sx={{ border: 0, boxShadow: 0, background: 'unset', height: '100%'}}>
                                            <CardMedia>
                                                <Grid container style={{borderRadius:'16px'}}>
                                                    <Grid md={6}>
                                                    <LazyLoadImage src={propertyData.imagePath[0].imagePath} alt={propertyData.name} width="100%" effect={'opacity'} style={{ aspectRatio: '394/267', objectFit: 'cover', padding:'5px' }} />
                                            
                                                    </Grid>
                                                    <Grid md={3}>
                                                    <LazyLoadImage src={propertyData.imagePath[1].imagePath} alt={propertyData.name} width="100%" effect={'opacity'} style={{  aspectRatio: '394/267', objectFit: 'cover', padding:'5px' }} />
                                                    <LazyLoadImage src={propertyData.imagePath[2].imagePath} alt={propertyData.name} width="100%" effect={'opacity'} style={{ aspectRatio: '394/267', objectFit: 'cover', padding:'5px' }} />
                                            
                                                    </Grid>
                                                    <Grid md={3}>
                                                    <LazyLoadImage src={propertyData.imagePath[3].imagePath} alt={propertyData.name} width="100%" effect={'opacity'} style={{ aspectRatio: '394/267', objectFit: 'cover', padding:'5px' }} />
                                                    <LazyLoadImage src={propertyData.imagePath[4].imagePath} alt={propertyData.name} width="100%" effect={'opacity'} style={{ aspectRatio: '394/267', objectFit: 'cover', padding:'5px' }} />
                                            
                                                    </Grid>
                                                </Grid>
                                            </CardMedia>
                                      </Card> */}
                                {/* <CardContent sx={{ padding: 0, paddingTop: '0.5em' }}>
                                        <Box display={'flex'} justifyContent={'space-between'}>
                                          <Box>
                                            {propertyData.type && (
                                              <Button variant="outlined" size={'small'} sx={{ fontSize: '0.7em', borderRadius: '20px', lineHeight: 1.3, textTransform: 'uppercase', fontWeight: 'bold', marginRight: '1em' }}>
                                                {propertyData.type}
                                              </Button>
                                            )}
                                            <Typography variant="body2" component="span" sx={{ opacity: 0.7 }}>
                                              {propertyData.roomType + (propertyData.propertySpec.noOfBeds ? ' · ' + propertyData.propertySpec.noOfBeds + ' beds' : '')}
                                            </Typography>
                                            <Button variant="outlined" size={'small'} sx={{ fontSize: '0.7em', borderRadius: '20px', lineHeight: 1.3, textTransform: 'uppercase', fontWeight: 'bold', marginLeft: '1em' }}>
                                              {propertyData.costPerDay }&euro; per day
                                            </Button>
                                          </Box>
                                          <Stack direction="row" alignItems="center" gap={0.5}>
                                            <StarRounded color="secondary" />
                                            <Typography variant="body2" component="span">
                                              {propertyData.overAllRating}
                                            </Typography>
                                          </Stack>
                                        </Box>
                      
                                        
                                      </CardContent> */}

                            </Grid>
                        ) : (
                            loading ? (
                                <CircularProgress />
                            )
                            
                            :""
                        )
                        }


                    </Grid>
                    <br></br><br></br><br></br>
                </>
            ) : (

                <></>
            )
            )}



            <Snackbar
                style={{ top: '50%', bottom: '50%', left: '40%', right: '50%', whiteSpace: 'pre-wrap', width: '300px' }}
                autoHideDuration={4000}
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