//This file is one -> it have all backend API calls
import axios from "axios";
const BACKEND_APP_URL = "https://localhost:8080/api";

const config = {
  headers: {
    "token": `${localStorage.getItem('token')}`
  }
};

export const loginUser = (username,password) => {
    return fetch(BACKEND_APP_URL+"/auth/signin", {
            method: "POST",
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
              "userName":username,
              "password":password
              })
          });
}

export const getAllUsers = () => {
  return fetch(BACKEND_APP_URL+"/users_with_status", {
          method: "GET",
          headers: {'Content-Type': 'application/json','token': ''+localStorage.getItem('token')},
        })
        .catch(error=>{
            console.log("Error while getAllMovies");
        })
}

export const searchProperty = (searchData) => {
  
  // return axios.get(BACKEND_APP_URL+"/property/myproperty/"+localStorage.getItem("userId"),
  // config);
  let url = "";
  if(searchData){
    url = BACKEND_APP_URL+"/property/search?"+searchData;
  } else {
    url = BACKEND_APP_URL+"/property/search";
  }
  
  console.log(url);
  return fetch(url, {
    method: "GET",
    headers: {'Content-Type': 'application/json', "token": `${localStorage.getItem('token')}`}
        })
        .catch(error=>{
            console.log("Error while getMyPropertsy", error);
        })

}

export const getMyProperty = () => {
  
  // return axios.get(BACKEND_APP_URL+"/property/myproperty/"+localStorage.getItem("userId"),
  // config);
 
  let url = BACKEND_APP_URL+"/property/myproperty/"+localStorage.getItem("userId");
  console.log(url);
  return fetch(url, {
    method: "GET",
    headers: {'Content-Type': 'application/json', "token": `${localStorage.getItem('token')}`}
        })
        .catch(error=>{
            console.log("Error while getMyPropertsy", error);
        })

}

export const getPropertyById = (id) => {
  
  // return axios.get(BACKEND_APP_URL+"/property/myproperty/"+localStorage.getItem("userId"),
  // config);
 
  let url = BACKEND_APP_URL+"/property/"+id;
  console.log(url);
  return fetch(url, {
    method: "GET",
    headers: {'Content-Type': 'application/json', "token": `${localStorage.getItem('token')}`}
        })
        .catch(error=>{
            console.log("Error while getMyPropertsy", error);
        })

}


export const getAllSlotsByProperty = (id) => {
  
  let url = BACKEND_APP_URL+"/property/slots/"+id;
  console.log(url);
  return fetch(url, {
    method: "GET",
    headers: {'Content-Type': 'application/json', "token": `${localStorage.getItem('token')}`}
        })
        .catch(error=>{
            console.log("Error while getMyPropertsy", error);
        })

}

export const addSlots = (propertyId, range) => {
  let data = {
    "propertyId": propertyId,
    "availableDays": range
  }
  return axios.post(BACKEND_APP_URL+"/propertyslot",data,  {
    headers: {
      "token": `${localStorage.getItem('token')}`,
    }
  });
}

export const getPropertyNAslotsById = (id) => {
  
  let url = BACKEND_APP_URL+"/property/booked-date/"+id;
  console.log(url);
  return fetch(url, {
    method: "GET",
    headers: {'Content-Type': 'application/json', "token": `${localStorage.getItem('token')}`}
        })
        .catch(error=>{
            console.log("Error while getMyPropertsy", error);
        })

}


export const logoutUser = (userId) => {
  console.log("logoutUser called"+userId);
  return fetch(BACKEND_APP_URL+"/auth/signout/"+userId, {
          method: "POST",
          headers: {'Content-Type': 'application/json'}
        });
}

export const registerUser = (formData) => {
  return axios.post(BACKEND_APP_URL+"/auth/signup",formData,  {});
}

export const addProperty = (formData) => {
  return axios.post(BACKEND_APP_URL+"/property",formData,  {
    headers: {
      "token": `${localStorage.getItem('token')}`,
      'Content-Type': 'multipart/form-data'
    }
  });
}


export const bookingByUserProperty = (propertyId, checkInDate, checkOutDate, numberOfPersonStay) => {
  console.log(typeof checkInDate.toString());
  console.log(typeof checkOutDate.toString());
  const requestBooking = {
        "propertyId":propertyId,
        "tenantId":localStorage.getItem('userId'),
        "checkInDate":checkInDate.toString(),
        "checkOutDate":checkOutDate.toString(),
        "numberOfPersonStay":numberOfPersonStay
    }
   
  return axios.post(BACKEND_APP_URL+"/reservation",requestBooking, {
    headers: {
      "token": `${localStorage.getItem('token')}`,
      'Content-Type': 'application/json'
    }
  });
}
export const getBookingByUserProperty = (userId) => {
    
    return axios.get(BACKEND_APP_URL+"/reservation/"+userId, {
      headers: {
        "token": `${localStorage.getItem('token')}`,
        'Content-Type': 'application/json'
      }
    });
}


 
export const getMessageByHostId = (hostId) => {
  return axios.get(BACKEND_APP_URL+"/message/from-id/"+hostId,  {
    headers: {
      "token": `${localStorage.getItem('token')}`,
      'Content-Type': 'application/json'
    }
  });
}

export const createMessgae = (fromId,toId, propertyId, message) => {

  const messageObject ={
    "fromId":fromId,
    "toId":toId,
    "propertyId":propertyId,
    "message":message
  }

  return axios.post(BACKEND_APP_URL+"/message/",messageObject,  {
    headers: {
      "token": `${localStorage.getItem('token')}`,
      'Content-Type': 'application/json'
    }
  });
}

export const createHostReplyMessgae = (fromId,convertId, message) => {

  const messageObject ={
    "fromId":fromId,
    "convertId":convertId,
    "message":message
  }

  return axios.post(BACKEND_APP_URL+"/message/hostreply",messageObject,  {
    headers: {
      "token": `${localStorage.getItem('token')}`,
      'Content-Type': 'application/json'
    }
  });
}
 
export const getAllMessageByTenantIdAndPropertyId =(propertyId, tenantId) => {
   
  return axios.get(BACKEND_APP_URL+"/message?tenantId="+tenantId+"&propertyId="+propertyId, {
    headers: {
      "token": `${localStorage.getItem('token')}`,
      'Content-Type': 'application/json'
    }
  });

}

export const getByMessageConversationId =(conversationId) => {
  return axios.get(BACKEND_APP_URL+"/message/conversationId?conversationId="+conversationId, {
    headers: {
      "token": `${localStorage.getItem('token')}`,
      'Content-Type': 'application/json'
    }
  });

}

export const getRecommentationProperty =(userId) => {
  return axios.get(BACKEND_APP_URL+"/recommend/users/"+userId+"/recommendations", {
    headers: {
      "token": `${localStorage.getItem('token')}`,
      'Content-Type': 'application/json'
    }
  });

}




export const saveReview = (rating, review, propertyId) => {

  let data = JSON.stringify({
    "rating":rating,
    "propertyId":propertyId,
    "review":review,
    "userId":localStorage.getItem("userId")
});


  return axios.post(BACKEND_APP_URL+"/property/ratings",data,  {
    headers: {
      "token": `${localStorage.getItem('token')}`,
      'Content-Type': 'application/json'
    }
  });
}

export const editProperty = (formData, id) => {
  return axios.put(BACKEND_APP_URL+"/property/"+id+"/"+localStorage.getItem("userId")
  ,formData,  {
    headers: {
      "token": `${localStorage.getItem('token')}`,
      'Content-Type': 'multipart/form-data'
    }
  });
}

export const deletePropertySlot = (slotId, propertyId) => {
  return axios.delete(BACKEND_APP_URL+"/propertyslot/"+slotId+"/"+propertyId,{
    headers: {
      "token": `${localStorage.getItem('token')}`,
      'Content-Type': 'application/json'
    }
  }
  
  );
}

export const deletePropertyImages = (imageId, propertyId) => {
  return axios.delete(BACKEND_APP_URL+"/property/"+imageId+"/"+propertyId+"/"+localStorage.getItem("userId"),
  {
    headers: {
      "token": `${localStorage.getItem('token')}`,
      'Content-Type': 'application/json'
    }
  }
    );
}

export const deleteProperty = (propertyId) => {
  return axios.delete(BACKEND_APP_URL+"/property/"+propertyId+"/"+localStorage.getItem("userId"),
  {
    headers: {
      "token": `${localStorage.getItem('token')}`,
      'Content-Type': 'application/json'
    }
  }
    );
}


export const deleteMessageCoversation = (conversationId) => {
  return axios.delete(BACKEND_APP_URL+"/message/conversation/"+conversationId,
  {
    headers: {
      "token": `${localStorage.getItem('token')}`,
      'Content-Type': 'application/json'
    }
  }
    );
}


  

export const getUser = (id) => {
  return fetch(BACKEND_APP_URL+"/user/"+id, {
          method: "GET",
          headers: {'Content-Type': 'application/json', "token": `${localStorage.getItem('token')}`}
        });
}

export const isUserNameAlreadyExists = (username) => {
  return fetch(BACKEND_APP_URL+"/auth/username/exists/"+username, {
          method: "GET",
          headers: {'Content-Type': 'application/json'},
        });
}

export const isEmailAlreadyExists = (email) => {
  return fetch(BACKEND_APP_URL+"/auth/email/exists/"+email, {
          method: "GET",
          headers: {'Content-Type': 'application/json'},
        });
}

export const getAllCountries = () => {
  return fetch(BACKEND_APP_URL+"/country", {
          method: "GET",
          headers: {'Content-Type': 'application/json','token': ''+localStorage.getItem('token')},
        });
}

export const getAllStatesByCountry = (country) => {
  return fetch(BACKEND_APP_URL+"/country/states/"+country, {
          method: "GET",
          headers: {'Content-Type': 'application/json','token': ''+localStorage.getItem('token')},
        });
}
export const getAllCitiesByCountry = (country, state) => {
  return fetch(BACKEND_APP_URL+"/country/cities/"+country+"/"+state, {
          method: "GET",
          headers: {'Content-Type': 'application/json','token': ''+localStorage.getItem('token')},
        });
}
export const editUsers = (formData) => {
  return axios.put(BACKEND_APP_URL+"/user/"+localStorage.getItem("userId"),formData,  config);
 
  // return fetch(BACKEND_APP_URL+"/user/"+localStorage.getItem("userId"), {
  //         method: "PUT",
  //         headers: {'Content-Type': 'application/json','token': ''+localStorage.getItem('token')},
  //         body: JSON.stringify({
  //           "firstName":fname,
  //           "lastName":lname,
  //           "password":password,
  //           "email":email,
  //           "role":role,
  //           })
  //       });
}

export const pendingAccount = () => {
  return axios.get(BACKEND_APP_URL+'/user/sellers', config);
     
};

export const StatusApprove = (data) => {
  return axios.put(BACKEND_APP_URL+'/user/status',data ,config);
};

export const getAllProperties = (data) => {

  return fetch(BACKEND_APP_URL+"/property", {
    method: "GET",
    headers: {'Content-Type': 'application/json', "token": `${localStorage.getItem('token')}`}
  });
};