import { Button, Card, IconButton, Tooltip, Typography } from "@mui/material";
import React, { useState, useEffect } from "react";
import DeleteIcon from '@mui/icons-material/Delete';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PracticeLessson from "./PracticeLesson";

export default function Practice({setPractice, practice}) {

    const [inputFields, setInputFields] = useState([{
        startDate:'',
        endDate:''
    } ]);
    // function saveLessons(index){
    //     let d = [];
    //     d = groups;
    //     d[index] = inputFields;
    //     setPractice(d);
    // }

    // function deletePractice(index){
    //     setInputFields([{
    //         day:'',
    //         timeRange: {
    //             startTime:'',
    //             endTime:''  
    //         }
    //     } ]);
    //     const rows = [...practice];
    //     rows.splice(index, 1);
    //     setPractice(rows);
    // }

    return (
        <>
        {
           <><Card style={{padding:'10px', backgroundColor:'white'}}>
           <Typography style={{padding:'20px 20px 0px 20px', float:'left', fontWeight:'700'}}>ADD SLOTS : </Typography>
{/*             
           <Tooltip title="Save lessons">
                <IconButton style={{ color: 'white', backgroundColor:"#262673" }}
                 onClick={(e) => saveLessons(val-1)} 
                 aria-label="delete" size="large">
                  <CheckCircleIcon sx={{fontSize:'10px'}}/>
                </IconButton>
                </Tooltip> */}
{/* 
                <Tooltip title="Save lessons">
                <IconButton style={{ color: 'white', backgroundColor:"#262673" }}
                 onClick={(e) => deletePractice(val-1)} 
                 aria-label="delete" size="large">
                  <DeleteIcon sx={{fontSize:'10px'}}/>
                </IconButton>
                </Tooltip> */}
     
          <PracticeLessson setInputFields={setInputFields} inputFields={inputFields} setPractice={setPractice} practice={practice}/><br></br>
     
                    
            </Card><br></br>
           </>
        }
        </>
    );
};