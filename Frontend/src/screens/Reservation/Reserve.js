import Typography from '@mui/material/Typography';
 
import { getBookingByUserProperty } from '../../util/apiCalls'
import React, { useState } from 'react';
import { Card, CardActions, CardMedia, Divider, Grid } from '@mui/material';
import Header from '../../common/header/Header';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import moment from 'moment';
export default function Reserve() {

    React.useEffect(() => {
        getAllpropertyReserveById();
    }, [])
   
   const [reserveData, setReserveData] = React.useState([]);
   
   function getAllpropertyReserveById(){
        
        getBookingByUserProperty(localStorage.getItem('userId')).then(resp => {
            console.log(resp.data);

            setReserveData(resp.data);
           
           
                     
                 
     }).catch(error => {
            console.log("login user err " + error);
        });
    }

     

  return (
    <div>
     <Header />
        <br/>
        <br/>
    <Grid container direction="row" rowSpacing={2} style={{ padding: '20px' }} >
    {
                reserveData && reserveData.length > 0 ? 
                (
                    reserveData.map(me => (
                        <Grid item xs={12} sm={12} lg={12} md={12}>

        <Card style={{padding:'10px', backgroundColor:'aliceblue'}}>
            <Grid container>
                <Grid md={4}>
                    <CardMedia>
                <LazyLoadImage src={ 
                  me.property.imagePath[0].imagePath} alt={me.property.name} width="100%" effect={'opacity'} style={{ borderRadius: '16px', aspectRatio: '394/267', objectFit: 'cover' }} />
                </CardMedia>
                </Grid>
                <Grid md={8}>
                <Typography variant='h6' style={{marginLeft:'50px', opacity:'1', fontWeight:'700'}}>

                    {me.property.name}
                    </Typography>
                    <div style={{ marginLeft:'45px',display: 'flex' }}>
                                    <LocationOnIcon sx={{ fill: 'red', marginTop: '-5px' }} />
                                    <Typography variant="body2" component="span" sx={{ opacity: 0.7, fontSize: '0.8em', borderRadius: '20px', lineHeight: 1.1, marginRight: '1em' }}>
                                        {me.property.city + "," + me.property.state + "," + me.property.country}
                                    </Typography>
                                    </div>
                    <br></br>
                    <Card style={{marginLeft:'45px',width:'90%', padding:'10px', textAlign:'center'}}>
                        <Grid container>
                            <Grid md={4} style={{textAlign:'center'}}>
                            <Typography variant='body' style={{ opacity:'0.5', fontWeight:'700'}}>
                            CHECK-IN</Typography>
                            <Typography variant='h6' style={{ opacity:'0.8', fontWeight:'700'}}>
                                {me.checkInDate}</Typography>
                            </Grid>
                            <Divider orientation="vertical" flexItem />
                            <Grid md={4} style={{textAlign:'center'}}>
                            <Typography variant='body' style={{ opacity:'0.5', fontWeight:'700'}}>
                            CHECK-OUT</Typography>
                            <Typography variant='h6' style={{opacity:'0.8', fontWeight:'700'}}>
                                {me.checkOutDate}</Typography>
                            </Grid>
                            <Divider orientation="vertical" flexItem /> 
                            <Grid md={3} style={{textAlign:'center'}}>
                            <Typography variant='body' style={{ opacity:'0.5', fontWeight:'700'}}>
                            GUEST(S)</Typography>
                            <Typography variant='h6' style={{opacity:'0.8', fontWeight:'700'}}>
                                {me.numberOfPeoplesStay}</Typography>
                            </Grid>
                        </Grid>
                    </Card>

                    
        <CardActions>
        <Typography variant='subtitle1' style={{marginLeft:'50px', opacity:'0.4', fontStyle:'italic'}}>
         Reserved on {moment(me.reservedOn).format("DD/MM/YYYY hh:mm a")}
         </Typography>
        </CardActions>
        
         
         
                </Grid>

            </Grid>
         
      
       
         {/* <Typography variant='subtitle1' style={{marginLeft:'50px', opacity:'0.8',}}>
         propertySLot : booking dates {me.propertySLot[0].date}
 
         </Typography> */}
         
         
       
         
         
                </Card>
    </Grid>
                    ))
                ):<p style={{ color: 'red'}}>Your reservation list is empty</p>
             }
    
    
    
   
 

</Grid>
    </div>
  )
}

 

