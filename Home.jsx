import React from 'react'
import DrawerAppBar from './NaveHome'
import img from './assets/photo.png'
import './Home.css'
import { HighlightTwoTone } from '@mui/icons-material'
import Navbar from './navbar'
import { Link, Router } from 'react-router-dom'

function Home1() {
  return (
    <>
    <div className='clg-wrapper2'>
      <DrawerAppBar/>
       
      <div className="imm">
      <div className="heading-clg">
        
         <h1 className='hd-cl'>Hotel Booking System</h1>
        </div>
         
            <div className="all-input">
        
                <div className="clg-input">

         <div className="inputs">
      <div className="">

         <label htmlFor="">Select dates</label>
         </div>
           <input type="date" name="" id="" className='input-cl1'/>
        </div>
         
         <div className="guest">
         <div className=""><label htmlFor="">Select Room and Guest</label></div>
         
        <div className="inputs-2">
          <input type="number" name="" id="" placeholder='1 Room ,2Guests' required className='input-cl2'/>
        </div>
    </div>
     <Link to={'/book'}> <button className='book'> Book Now
         </button></Link>
        
         
      </div>
      </div>
      </div>
      </div>    
    </>
  )
}

export default Home1