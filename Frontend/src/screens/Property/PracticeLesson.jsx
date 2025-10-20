import { Button, Card, FormControl, IconButton, InputLabel, MenuItem, Select, TextField, Tooltip } from "@mui/material";
import { DatePicker, DesktopDatePicker, LocalizationProvider, TimePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import React, { useState, useEffect } from "react";
import DeleteIcon from '@mui/icons-material/Delete';
import AddBoxIcon from '@mui/icons-material/AddBox';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import moment from "moment";
export default function PracticeLessson({setInputFields, inputFields, setPractice, practice}) {
    

    const addInputField = ()=>{
        setInputFields([...inputFields, {
            startDate:'',
            endDate: ''
        } ])
        setPractice([...inputFields, {
            startDate:'',
            endDate: ''
        } ]);
    }
    const removeInputFields = (index)=>{
        const rows = [...inputFields];
        rows.splice(index, 1);
        setInputFields(rows);
        setPractice(rows);
        //setLessons(rows);
   }

   const handleChange = (index, evnt)=>{
    
    const { name, value } = evnt.target;
    const list = [...inputFields];
    list[index][name] = value;
    setInputFields(list);
    setPractice(list);
   // setLessons(list);
}

const handleSDateChange = (index, value)=>{
    //const { name, value } = evnt.target;
    const list = [...inputFields];
    list[index].startDate = value;
    console.log(list);
    setInputFields(list);
    setPractice(list);
}

const handleEDateChange = (index, value)=>{
    //const { name, value } = evnt.target;
    const list = [...inputFields];
    list[index].endDate = value;
    console.log(list);
    setInputFields(list);
    setPractice(list);
    // let l=[];
    // l = list;
    // l[index].timeRange.endTime = moment(value).format("hh:mm:ss");
    // setPractice(l);
    ///setLessons(list);
}

    // React.useEffect(() => {
    //     let d = [];
    //     d= lessons;
    //     d.push(lesson);
    //     setLessons(inputFields);
    //   }, [inputFields]);
    // React.useEffect(() => {
    //     let d = [];
    //     d= lessons;
    //     d.push(lesson);
    //     setLessons(d)
    //   }, [lesson]);

    // let data = {
    //     day: day,
    //     timeRange: {
    //         startTime: selectStartTime,
    //         endTime: selectFinishTime
    //     }
    // }

    // const handleDayChange = (e) => {
    //     data.day=e.target.value;
    //     setDay(e.target.value);
    // };

    

    // const handleStartTimeChange = (newValue) => {
    //     data.startTime=newValue;
    //     setSelectStartTime(newValue);
    //   };

    //   const handleFinishTimeChange = (newValue) => {
    //     data.endTime=newValue;
    //     setSelectFinishTime(newValue);
    //   };

    //   function deleteLesson(count){
    //     console.log(count);
    //     let d = [];
    //     d= lessons;
    //         if (count > -1) { // only splice array when item is found
    //         d.splice(count, 1); // 2nd parameter means remove one item only
    //         }

    //         // array = [2, 9]
    //         console.log(d); 
    //         setLessons(d);
    //         let n=lessonCount
    //         setLessonCount(n-1);
    //   }

    //   function addLesson(count){
    //     let d = [];
    //     d= lessons;
    //     d.push(data);
    //     setLessons(d)
    //   }

    return (
        <>
        <Button variant="contained" style={{ backgroundColor:'#EB5757', color:'#fff', float: 'right', marginRight:'90px' }} onClick={addInputField}><AddBoxIcon/>&nbsp;SLOTS</Button>
        <br></br><br></br>
       { (inputFields.map((data, index)=>{

                const {startDate, endDate} = data;
                return(
        <Card style={{padding:'14px', backgroundColor:'azure', marginBottom:'10px'}}>

            <LocalizationProvider dateAdapter={AdapterDateFns} style={{maxWidth:'50% !important'}}> 
        <DesktopDatePicker
          label="Start Date"
          value={startDate}
          style={{maxWidth:'50% !important'}}
          name="startDate"
          disablePast
          onChange={(val)=>handleSDateChange(index, val)} 
          renderInput={(params) => <TextField {...params} error={false} style={{maxWidth:'50% !important'}}/>}
        /></LocalizationProvider> &nbsp;&nbsp;&nbsp;
        <br></br><br></br>
        <LocalizationProvider dateAdapter={AdapterDateFns}  style={{maxWidth:'50% !important'}}> 
    <DesktopDatePicker
      label="End Date"
      value={endDate}
      disablePast
      style={{maxWidth:'50% !important'}}
      onChange={(val)=>handleEDateChange(index, val)} 
      renderInput={(params) => <TextField {...params} error={false} label="End Date"  style={{maxWidth:'50% !important'}}/>}
    /></LocalizationProvider>
&nbsp;&nbsp;&nbsp;
<Tooltip title="Delete slot">
                <IconButton style={{ color: 'white', backgroundColor:'#EB5757' }}
                 onClick={(e) => removeInputFields(index)} 
                 aria-label="delete" size="large">
                  <DeleteIcon sx={{fontSize:'30px'}}/>
                </IconButton>
                </Tooltip>
        </Card>
        )
    }))
}
</>
)
};