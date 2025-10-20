
import React from 'react'
import { createHostReplyMessgae, createMessgae, deleteMessageCoversation, getByMessageConversationId, getMessageByHostId } from '../../util/apiCalls';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Avatar, Box, FormControl, Grid, TextField, Divider, Snackbar } from '@mui/material';
import { Stack } from '@mui/material'
import moment from 'moment';
import Header from '../../common/header/Header';
import DeleteIcon from '@mui/icons-material/Delete';

function Message() {

  const [messageData, setMessageData] = React.useState({});
  const [userList, setUserList] = React.useState({});
  const [message, setMessage] = React.useState('');
  const [selectedConversationId, setSelectedConversationId] = React.useState('');
  const [sendMessageButton, setsendMessageButton] = React.useState(true);

  React.useEffect(() => {

    getMessageByHostId(localStorage.getItem('userId')).then(resp => {

      if (resp != undefined) {
        setUserList(resp.data);

      } else {
        console.log(resp.data);
      }

    }).catch(error => {
      console.log("login user err " + error);
    });
  }, [])


  const getMessageList = (id) => {
    setSelectedConversationId(id);
    getByMessageConversationId(id).then(resp => {

      if (resp != undefined) {
        setMessageData(resp.data);
        setsendMessageButton(false);
        


      } else {
        console.log(resp.data);
      }

    }).catch(error => {
      console.log("login user err " + error);
    });
  }
  const [openSnack, setOpenSnack] = React.useState(false);

  const handleSnackClose = () => {
    setOpenSnack(!openSnack);
  };

  const sendMessage = () => {
    if (message !== null && message !== undefined && message !== "") {
       
      createHostReplyMessgae(localStorage.getItem('userId'), selectedConversationId, message).
        then(resp => {
          setMessage("");
          getByMessageConversationId(selectedConversationId).then(resp => {

            if (resp != undefined) {
              setMessageData(resp.data);

            } else {
              console.log(resp.data);
            }

          }).catch(error => {
            console.log("login user err " + error);
          });

        }).catch(error => {
          console.log("login user err " + error);
        });
    }else {
      setOpenSnack(true);
    }

  }


  const deleteMessageCoversationId = (coversationId) => {

     
    deleteMessageCoversation(coversationId).then(resp => {
        console.log(resp);
        getMessageByHostId(localStorage.getItem('userId')).then(resp => {

          if (resp != undefined) {
            setUserList(resp.data);
            getMessageList(coversationId);

    
          } else {
            console.log(resp.data);
          }
    
        }).catch(error => {
          console.log("login user err " + error);
        });

   }).catch(error => {
       console.log("login user err " + error);
   });
 
    
        
   }

  return (
    <div>
      <Header />
      {userList && userList != undefined ? (

        <>
          <Grid container style={{padding:'20px'}}>
            <Grid item xs={4}>


              <Card style={{ minWidth: 100, height: 500, overflow:'auto', padding:'10px',boxShadow:'0px 0px 1px 1px' }}>

                {Object.keys(userList).map(each => (

                  // messageData[each].map(e =>(

                  <>
                    <Stack direction="column" gap={2}>
                      <Typography variant={"body"} style={{ fontWeight:'600', cursor:'pointer' }} onClick={() => getMessageList(each.split("####")[1])} component="span">
                      {each.split("$$$$")[0]} <br></br> 
                      <Typography style={{ opacity: '0.4' }} variant="subtitle" component="span">
                      ({each.split("$$$$")[1].split("####")[0]} )
                      </Typography>
                       
                      <DeleteIcon 
            onClick={()=>deleteMessageCoversationId(each.split("####")[1])}
            
             size="large" sx={{ fill:'red', cursor:'pointer', float:'right'}} />

                        </Typography>
                        
                      <br />
                      <br />
                    </Stack>
                    <Divider/>
                  </>



                  // ))

                ))}


                <br />
              </Card>
            </Grid>
            <Grid item xs={8}>
              <Card style={{ minWidth: 300, height: 500, overflow:'auto', boxShadow:'0px 0px 1px 1px'  }}>
                <FormControl required={true} fullWidth variant="outlined" style={{ textAlign: 'center', paddingBottom: '15px', padding: '20px' }}>
                  <TextField
                    label="Enter your message"
                    size="small"
                    id="standard-adornment-email"
                    type={'text'}
                    rows={4}
                    multiline
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </FormControl>

                <Button sx={{ fontSize: '0.9em', textTransform: 'uppercase', fontWeight: 'bold', background: 'linear-gradient(to right,#E61E4D 0%,#E31C5F 50%,#D70466 100%)', color: '#fff', marginLeft: '20px' }}
                  onClick={sendMessage} disabled={sendMessageButton}>&nbsp;SEND</Button>

                {messageData && messageData != undefined && messageData.length > 0 ? (
                  messageData.map(me => (
                    <Box style={{ padding: '20px', width: '80%' }}>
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
                        <Typography variant='body1' style={{ fontWeight: '600' }}>{me.from.firstName} {me.from.lastName}</Typography>
                        <Typography variant='subtitle1' style={{ opacity: '0.4' }}> {moment(me.createdAt).format('DD/MM/YYYY hh:mm a')}</Typography>
                      </Stack>

                      <Typography variant='subtitle1' style={{ marginLeft: '50px', opacity: '0.8', fontStyle: 'italic' }}>{me.message}</Typography>

                    </Box>

                  ))
                ) : ""
                }





              </Card>
            </Grid>
          </Grid>
        </>
      ) : ''}


      {/* {messageData && messageData!=undefined ? (
      
      Object.keys(messageData).map((key, index) => {
        return (
          <div key={index}>
            <h2>
              {key}: {messageData[key]}
            </h2>

            <hr />
          </div>
        );
      })
      
      ) : ''} */}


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





    </div>


  )
}

export default Message
