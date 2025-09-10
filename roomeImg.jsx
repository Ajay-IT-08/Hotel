 import React from 'react'
 import './roomeImg.css'
import { colors } from '@mui/material'
import { Link } from 'react-router-dom'
   function Clg2() {
   return (
      <>
      <div className="parent-room">
      
      <div className="headings">
      <h2 className='hd-r'>Rooms Images*</h2> 

      <Link to={"/edit"}><h2 className='hd-r1'><button className='edi-1'>Edit</button></h2></Link>
      </div>

    <div className='Par'> 
      <div className='chil1'>
      <h3 className='z'>Single</h3>
      <img src="https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=600" alt=""  className='im1'/>
       <h3 className='c'>* $.9,987</h3>
         <button className='p'>SINGLE BED ROOM</button>
      </div>

      <div className='chil1'>
         <h3 className='z'>Double</h3>
       <img src="https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=600" alt=""  className='im1'/>
       <h3 className='c'>* $.9,987</h3>
         <button className='p'>DOUBLE BED ROOM</button>
      </div>

      <div className='chil1'>
         <h3 className='z'>Triple</h3>
       <img src="https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=600" alt=""  className='im1'/>
      <h3 className='c'>* $.9,987</h3>
         <button className='p'>TRIPLE BED ROOM</button>
      </div>

      <div className='chil1'>
      <h3 className='z'>Single</h3>
       <img src="https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=600" alt=""  className='im1'/>
      <h3 className='c'>* $.9,987</h3>
         <button className='p'>SINGLE BED ROOM</button>
      </div>

      <div className='chil1'>
         <h3 className='z'>Double</h3>
       <img src="https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=600" alt=""  className='im1'/>
       <h3 className='c'>* $.9,987</h3>
         <button className='p'>DOUBLE BED ROOM</button>
      </div>
      
      <div className='chil1'>
         <h3 className='z'>Triple</h3>
       <img src="https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=600" alt=""  className='im1'/>
      <h3 className='c'>* $.9,987</h3>
         <button className='p'>TRIPLE BED ROOM</button>
      </div>
 
      </div>
 </div>
 </> 

 
   )
 }
   
  export default Clg2
 