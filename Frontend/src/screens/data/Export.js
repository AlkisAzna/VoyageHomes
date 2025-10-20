import React from 'react';

import { StatusApprove, getAllProperties, pendingAccount } from '../../util/apiCalls';

import exportFromJSON from "export-from-json";
import PropTypes from "prop-types";
import DownloadForOfflineIcon from '@mui/icons-material/DownloadForOffline';
import Button from '@mui/material/Button';
import { Avatar, Grid } from '@mui/material';
import Header from '../../common/header/Header';


export default function ExportData() {
    const [responseData, setResponseData] = React.useState([]);

    function onClickxml() {
        const fileName = "propertyXml";
        let data = responseData;
        let fields = [];
        const exportType = exportFromJSON.types.xml;
        exportFromJSON({ data, fileName, exportType })
    }

    function onClickjson() {

        const fileName = "propertyJson";
        let data = responseData;

        const exportType = exportFromJSON.types.json;
        console.log(data);
        console.log(fileName);
        console.log(exportType);
        exportFromJSON({ data, fileName, exportType })
    }

    React.useEffect(() => {
        getAllProperties().then((resp) => {

            resp.json().then(data => {
                console.log(data);
                setResponseData(data);
            })


        })
            .catch((error) => {
                console.log(error.message);


            });
    }, []);


    return (
        <div>
            <Header />
            <br/>
            <Grid container>
                <Grid md={3}></Grid>
                <Grid md={6}>
                    <table style={{border:'1px SOLID lightgrey', padding:'20px', borderRadius:'10px'}}>
                        <thead style={{fontWeight:'700', borderRadius:'10px', textAlign:'center'}}>
                            <tr><td  style={{width:'300px'}}>Type of Data</td><td>ACTION</td></tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{textAlign:'center'}}>XML</td>
                                <td><Button onClick={onClickxml} variant='outlined' color='success'> <DownloadForOfflineIcon sx={{fill:'red'}}/>download </Button></td>
                            </tr>
                            <tr>
                                <td style={{textAlign:'center'}}>JSON</td>
                                <td><Button onClick={onClickjson} variant='outlined' color='success'>  <DownloadForOfflineIcon sx={{fill:'red'}}/>download</Button></td>
                            </tr>
                        </tbody>
                    </table>
                </Grid>
                <Grid md={3}></Grid>
            </Grid>



        </div>
    );
}
