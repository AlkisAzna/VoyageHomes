import { useEffect, useState } from 'react';
 
import { StatusApprove, addSlots, deletePropertySlot, getAllSlotsByProperty, pendingAccount } from '../../util/apiCalls';


import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import Button from '@mui/material/Button';
import { Snackbar, Divider } from '@mui/material';
import Header from '../../common/header/Header';
import Practice from '../Property/Practice';
import moment from 'moment';


export default function ViewSlots({viewSlotModal, propertyId}) {
    const [rows, setRows] = useState([]);
    const [practice, setPractice] = useState([]);
    const [snackMessage, setSnackMessage] = useState('');
    const [openSnack, setOpenSnack] = useState(false);
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = event => {
        setRowsPerPage(+event.target.value);
        setPage(0);
    };



    const columns = [
        { id: 'date', label: 'Date', maxWidth: 70 },
        { id: 'status', label: 'Status', maxWidth: 70 },
        { id: 'action', label: 'Action', maxWidth: 170 },

    ];

    const deleteSlot = (slotId) => {
        console.log(slotId, propertyId);
        deletePropertySlot(slotId, propertyId).then(resp => {
            console.log(resp);
         if (resp.status === 204) {
            console.log(resp);
            setSnackMessage('Slot deleted successfully');
            setOpenSnack(true);
            getAllSlots();
             
          }
        }).catch(function (error) {
            console.log(error);
            setSnackMessage(error);
            setOpenSnack(true);
          });
    };

    const saveSlot = () => {
        console.log(propertyId);
        if (practice === undefined || practice.length === 0) {
            setSnackMessage('Fields cannot be blank');
            setOpenSnack(true);
          } else {

            practice.length> 0 && practice.forEach(each => { 
                if(each !==null && each !=="" && each !== undefined ){
                  if(each.startDate !==null && each.startDate !=="" && each.startDate !== undefined){
                    each.startDate = moment(each.startDate).format('DD/MM/YYYY');
                  }
                  if(each.endDate !==null && each.endDate !=="" && each.endDate !== undefined){
                    each.endDate = moment(each.endDate).format('DD/MM/YYYY');
                  }
                }
                
              });

            addSlots(propertyId,practice).then(resp => {
                console.log(resp);
                if (resp.status === 201) {
                  console.log(resp);
                  setSnackMessage('Slots added successfully');
                  setOpenSnack(true);
                  setPractice([{
                    startDate:'',
                    endDate:''
                }])
                  getAllSlots();
                } else if (resp.status === 500) {
        
                  resp.json().then(data => {
                    setSnackMessage(data.message);
                    setOpenSnack(true);
                  })
        
                }
        
        
        
              }).catch(function (error) {
                setSnackMessage(error);
                setOpenSnack(true);
              });
          }
    };

    const handleSnackClose = () => {
        setOpenSnack(!openSnack);
      };

    const handleDelete = (row) => {

        
    };

    function getAllSlots() {
        getAllSlotsByProperty(propertyId).then(resp => {
            resp.json().then(data => {
            setRows(data);
            });
        })
            .catch(error => {
                console.error('Error:', error);
            });
    }

    useEffect(() => {
        getAllSlots();

    }, []);

    return (
        <div>


             ADD NEW SLOTS               

             {
                <>
            <Practice setPractice={setPractice} practice={practice} />
            <Button variant="contained" style={{alignItems:'center', backgroundColor:'#EB5757', color:'#fff'}} onClick={() => saveSlot()}>
            SAVE
        </Button>&nbsp;&nbsp;</>
        
          }

<br></br>
<br></br>
<Divider />
<br></br>
AVAILABLE SLOTS     
            <Paper sx={{ width: '98%', padding:'10px', backgroundColor:'aliceblue'}}>
            <TableContainer sx={{ minHeight: 300, maxHeight: 300, width: '100%', fontFamily:'Siara' }}>
                    <Table stickyHeader aria-label="sticky table" className="min-w-max w-full table-auto " style={{width:'100%'}}>
                      <TableHead style={{ backgroundColor: '#566573', color: 'white', padding: '10px' }}>
                            <TableRow style={{ textAlign: 'center' }}>
                                {columns.map(column => (
                                    <TableCell
                                    class="py-3 px-6 text-center"
                                        key={column.id}
                                        align={column.align}
                                        style={{ width: column.maxWidth, backgroundColor: '#566573', color: 'white', padding: '10px', fontFamily:'Siara' }}
                                    >
                                        {column.label}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {rows && rows.length > 0 
                            ? rows
                                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                .map(row => {
                                    return (
                                        <TableRow
                                            hover
                                            role="checkbox"
                                            tabIndex={-1}
                                            key={row.id}
                                            style={{ textAlign: 'center' }}
                                        >
                                            {columns.map(column => {
                                                const value = row[column.id];
                                                const value1 = column.id;
                                                console.log(value)
                                                return (

                                                    <TableCell key={column.id} align={column.align } style={{ width: column.minWidth, textAlign: 'center' }} class="whitespace-nowrap">
                                                        {
                                                            value1 === "action" ? (
                                                                <>
                                                                {
                                                                    row.status==="BOOKED" ? 
                                                                    (
                                                                        <>
<Button variant="contained" style={{alignItems:'center', backgroundColor:'#ffa1aa', color:'#fff'}} disabled>
                                                                        DELETE
                                                                    </Button>&nbsp;&nbsp;</>
                                                                    ):(
<>
<Button variant="contained" style={{alignItems:'center', backgroundColor:'#EB5757', color:'#fff'}} onClick={() => deleteSlot(row.id)}>
                                                                        DELETE
                                                                    </Button>&nbsp;&nbsp;</>
                                                                    )
                                                                }
                                                                    
                                                                    

                                                                </>
                                                            ) : (
                                                                            column.format ? column.format(value, row) : value
                                                                )
                                                        }
                                                    </TableCell>
                                                );
                                            })}
                                        </TableRow>
                                    );
                                }):""
                            }
                        </TableBody>

                    </Table>
                </TableContainer>
                <TablePagination
                    rowsPerPageOptions={[10, 25, 100]}
                    component="div"
                    count={rows && rows.length > 0  ? rows.length : 0}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />
            </Paper>

        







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

        </div>
    );
}
