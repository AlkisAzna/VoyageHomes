import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MenuIcon from '@mui/icons-material/Menu';
import PersonRounded from '@mui/icons-material/PersonRounded';
import SpatialAudioOffIcon from '@mui/icons-material/SpatialAudioOff';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { Box, CardHeader, Chip, Collapse, Grid, Snackbar } from '@mui/material';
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
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Image } from 'react-bootstrap';
import add from '../../assets/add.png';
import deletes from '../../assets/delete.png';
import edit from '../../assets/edit.png';
import Header from '../../common/header/Header';
import { deleteProperty, getMyProperty } from '../../util/apiCalls';
import AddProperty from './addProperty';
import EditProperty from './editProperty';
import { Container, CssBaseline, Stack } from '@mui/material'
import { StarRounded } from '@mui/icons-material';

import { LazyLoadImage } from 'react-lazy-load-image-component';
import { useNavigate } from 'react-router-dom';
import ViewSlots from '../slot/ViewSlots';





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
export default function Property() {
    const [isLoggedIn, setIsLoggedIn] = React.useState(false);
    const [openSnack, setOpenSnack] = React.useState(false);
    const [snackMessage, setSnackMessage] = React.useState('');
    const navigate = useNavigate();
    const [isEditPropertyOpen, setIsEditPropertyOpen] = React.useState(false);
    const [isAddPropertysOpen, setIsAddPropertysOpen] = React.useState(false);
    const [isViewSlotOpen, setIsViewSlotOpen] = React.useState(false);
    const [isViewLessonOpen, setIsViewLessonOpen] = React.useState(false);
    const [isViewQuizOpen, setIsViewQuizOpen] = React.useState(false);
    const [value, setValue] = React.useState(1);
    const [propertyData, setPropertyData] = React.useState("");
    const [applications, setApplications] = React.useState([]);
    const [isOpen, setIsOpen] = React.useState(false);
    const [selectedPropertyId, setSelectedPropertyId] = React.useState('');
    const [expanded, setExpanded] = React.useState(-1);

    const loginHandler = (value) => {
        setIsLoggedIn(value);
    }

    const handleExpandClick = () => {
        setExpanded(!expanded);
    };

    React.useEffect(() => {
        console.log("----->");
        getMyProperty().then(resp => {
            console.log(resp);
            resp.json().then(data => {
                console.log(data);
                setPropertyData(data);
                if (data.id !== undefined) {
                }


            });

        }).catch(error => {
            console.log("login user err " + error);
        });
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

    

    function toggleAddPropertyModal() {
        setIsAddPropertysOpen(!isAddPropertysOpen);
        if (isAddPropertysOpen === true) {
            getMyProperty().then(resp => {
                console.log(resp);
                resp.json().then(data => {
                    console.log(data);
                    setPropertyData(data);
                });

            }).catch(error => {
                console.log("login user err " + error);
            });
        }
    }

    function toggleDeletePropertyModal(propertyId) {
        //  deletePropertyById(propertyId).then(resp => {
        //   getMyProperty().then(resp => {
        //     console.log(resp);
        //     resp.json().then(data => {
        //         console.log(data);
        //         setPropertyData(data);
        //       });

        //   }).catch(error => {
        //     console.log("login user err " + error);
        //   });
        // }).catch(error => {
        //   console.log("deletePropertyById user err " ,error);
        //   setSnackMessage(error.response.data.message);
        //   setOpenSnack(true);
        // });
    }
function toggleViewSlotsModal(propertyId){
    console.log(propertyId);
    setIsViewSlotOpen(!isViewSlotOpen);
    setSelectedPropertyId(propertyId);
    if (isViewSlotOpen === true) {

    }
}
const deleteMyProperty = (propertyId) => {
 
     
    deleteProperty(propertyId).then(resp => {
        console.log(resp);
        if (resp.status === 204) {
          console.log(resp);
          setSnackMessage('Property deleted successfully');
          setOpenSnack(true);
          getMyProperty().then(resp => {
            console.log(resp);
            resp.json().then(data => {
                console.log(data);
                setPropertyData(data);
            });

        }).catch(error => {
            console.log("login user err " + error);
        });
           
        }
        else if (resp.status === 400) {
            setSnackMessage("This Property already reserved some users");
            setOpenSnack(true);
        }



      }).catch(function (error) {
        console.log(error);
        setSnackMessage("This Property already reserved some users");
        setOpenSnack(true);
      });


        }

    const toggleEditPropertyModal = (propertyId) => {
        setIsEditPropertyOpen(!isEditPropertyOpen);
        setSelectedPropertyId(propertyId);
        if (isEditPropertyOpen === true) {
            getMyProperty().then(resp => {
                console.log(resp);
                resp.json().then(data => {
                    console.log(data);
                    setPropertyData(data);
                });

            }).catch(error => {
                console.log("login user err " + error);
            });
        }
    }

    

    return (
        <React.Fragment>
            <Header loginHandler={loginHandler} />
            <br></br>

            {(localStorage.getItem("userId") !== undefined && localStorage.getItem("userId") !== null && localStorage.getItem("userId").trim() !== "" ? (
                <>


                    {(localStorage.getItem("userId") !== undefined && localStorage.getItem("userId") !== null && localStorage.getItem("userId").trim() !== "" && localStorage.getItem("role").trim() === "host") ? (
                        <Image src={add} onClick={toggleAddPropertyModal} style={{ float: 'right', height: '60px', marginRight: '3%', marginTop: '-10px', cursor: 'pointer' }}></Image>
                    ) : ""}
                    <br></br><br></br>
                    <Grid container direction="row" rowSpacing={2} style={{ paddingLeft: '20px', paddingRight: '20px' }} spacing={{ xs: 2, md: 4 }} columns={{ xs: 4, sm: 8, md: 12 }}>

 
                        {propertyData && propertyData !== "" && propertyData !== undefined && propertyData.propertyName !== null && propertyData.length > 0 ? (
                            propertyData.map((stay) => {
                                return (
                                  <Grid item xs={12} sm={6} lg={4} md={4}>
                                    <Card sx={{ border: 0, boxShadow: 0, background: 'unset', height: '100%', cursor:'pointer' }} >
                                      <CardMedia onClick={()=>window.open("/house/"+stay.id,'_blank')}>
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
                                          <span style={{ paddingVertical: 15,
            paddingHorizontal: 10,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center"}}>
                                          &nbsp;&nbsp;&nbsp;&nbsp;
                                          <EditIcon size="large" onClick={()=>toggleEditPropertyModal(stay.id)} sx={{fill:'red'}} />
                     &nbsp;&nbsp;&nbsp;&nbsp;
                     <DeleteIcon size="large" sx={{fill:'red'}}
                     onClick={()=>deleteMyProperty(stay.id)}
                      
                     /> &nbsp;&nbsp;&nbsp;&nbsp;
                     <CalendarMonthIcon size="large" sx={{fill:'red'}}
                     onClick={()=>toggleViewSlotsModal(stay.id)}
                      
                     /> </span>
                                        </Typography>
                                        <>
                     
                                        
                  </>
                                      </CardContent>
                                    </Card>
                                  </Grid>
                                )
                              })
                        ) : (
                            <Typography style={{ color: 'red',padding:'20px' }}>No records found!</Typography>
                        )
                        }


                    </Grid>
                    <br></br><br></br><br></br>
                </>
            ) : (

                <></>
            )
            )}

            <DialogAddSlot
                onClose={toggleAddPropertyModal}
                aria-labelledby="customized-dialog-title"
                open={isAddPropertysOpen}
            >
                <DialogTitleForModal id="customized-dialog-title" className="toolHeader" style={{ textAlign: 'center', color: 'black' }}>
                    ADD NEW PROPERTY
                </DialogTitleForModal>

                <AddProperty addPropertyModal={toggleAddPropertyModal} />

            </DialogAddSlot>

            <DialogAddSlot
                onClose={toggleViewSlotsModal}
                aria-labelledby="customized-dialog-title"
                open={isViewSlotOpen}
            >
                <DialogTitleForModal id="customized-dialog-title" className="toolHeader" style={{ textAlign: 'center', color: 'black' }}>
                    SLOTS
                </DialogTitleForModal>

                <ViewSlots viewSlotModal={toggleViewSlotsModal} propertyId={selectedPropertyId} />

            </DialogAddSlot>

            <DialogAddSlot
                onClose={toggleEditPropertyModal}
                aria-labelledby="customized-dialog-title"
                open={isEditPropertyOpen}
            >
                <DialogTitleForModal id="customized-dialog-title" className="toolHeader" style={{ textAlign: 'center', color: 'black' }}>
                    EDIT Property
                </DialogTitleForModal>

                <EditProperty editPropertyModal={toggleEditPropertyModal} propertyId={selectedPropertyId} /> 

            </DialogAddSlot>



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