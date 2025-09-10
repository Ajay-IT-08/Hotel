import React from 'react'
import './Dashboard.css'
import ImageRoundedIcon from '@mui/icons-material/ImageRounded';
import SupervisedUserCircleRoundedIcon from '@mui/icons-material/SupervisedUserCircleRounded';
import ListAltRoundedIcon from '@mui/icons-material/ListAltRounded';

function Dashboard1() {
  return (
    <>
    <div className="bg-img-1">
    <div className="hell">
    <div className="hii">
     {/* <ClgSidenave/> */}
     </div>
     <div className="parent-Dash  ">
     <div className="box-3"> 
     <h4 className='icons'><div className="icon-img"><SupervisedUserCircleRoundedIcon/>User count</div></h4> 
     <h4 className='icons'><div className="icon-img"><ImageRoundedIcon/>Availabel Rooms</div></h4>
     <h4 className='icons'><div className=" icon-img"><ListAltRoundedIcon/>Booking Rooms</div> </h4>

      
        </div> 
       </div> 
     </div>
  </div>
    </>
  )
}

export default Dashboard1