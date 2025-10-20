import * as React from 'react';
import * as ReactDOM from 'react-dom';
import axios from 'axios';
import { MapContainer, TileLayer, useMap ,Popup, Marker} from 'react-leaflet'
import 'leaflet/dist/leaflet.css';
import { useState } from 'react';
import Leaflet from 'leaflet';



import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import iconRetina from 'leaflet/dist/images/marker-icon-2x.png';
let DefaultIcon = Leaflet.icon({
            ...Leaflet.Icon.Default.prototype.options,
            iconUrl: icon,
            iconRetinaUrl: iconRetina,
            shadowUrl: iconShadow
        });
        Leaflet.Marker.prototype.options.icon = DefaultIcon;
export default function OpenStreetMaps({street, city, state, country}) {
    const[latitude, setlatitude] = useState("");
    const[longitude, setlongitude] = useState("");

    const baseUrl = "https://nominatim.openstreetmap.org/search?format=json&limit=3&q=%22"+street+","+city+","+state+","+country;
    React.useEffect(() => {
    axios.get(baseUrl).then(response => {
        const data = response.data;
        console.log(data);
        if(data.length > 0){
          setlatitude(data[0].lat);
          setlongitude(data[0].lon);
          let arr = [];
          arr.push(data[0].lat);
          arr.push(data[0].lon);
          setPosition(arr)
          console.log(data);
        } else {
            axios.get("https://nominatim.openstreetmap.org/search?format=json&limit=3&q=%22"+city+","+state+","+country).then(response => {
            const data = response.data;
            if(data.length > 0){
              setlatitude(data[0].lat);
              setlongitude(data[0].lon);
              let arr = [];
              arr.push(data[0].lat);
              arr.push(data[0].lon);
              setPosition(arr)
              console.log(data);
            } else {
              axios.get("https://nominatim.openstreetmap.org/search?format=json&limit=3&q=%22"+state+","+country).then(response => {
            const data = response.data;
            if(data.length > 0){
              setlatitude(data[0].lat);
              setlongitude(data[0].lon);
              let arr = [];
              arr.push(data[0].lat);
              arr.push(data[0].lon);
              setPosition(arr)
              console.log(data);
            } else {
              axios.get("https://nominatim.openstreetmap.org/search?format=json&limit=3&q=%22"+country).then(response => {
            const data = response.data;
            if(data.length > 0){
              setlatitude(data[0].lat);
              setlongitude(data[0].lon);
              let arr = [];
              arr.push(data[0].lat);
              arr.push(data[0].lon);
              setPosition(arr)
              console.log(data);
            } else {
            }
          })
          .catch(error => {
              console.error('Error:', error);
          });
            }
          })
          .catch(error => {
              console.error('Error:', error);
          });
            }
        })
            .catch(error => {
                console.error('Error:', error);
            });
        }
        
    
    })
        .catch(error => {
            console.error('Error:', error);
        });
      }, [])
  
        const [position, setPosition ]  = React.useState([]);
  return (

      (position && position.length > 0) ? (
        <MapContainer center={position} scrollWheelZoom={false}
        zoom={12}
        style={{ height: '100vh', width: '100wh' }}>
         <TileLayer
           attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
         />
         <Marker position={position}>
           <Popup>
             A pretty CSS3 popup. <br /> Easily customizable.
           </Popup>
         </Marker>
       </MapContainer>
      ) : ""
        
    
  );
}