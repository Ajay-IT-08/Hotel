import React from 'react'
import './navbar.css'
import room from '../assets/cartoon-room1.webp'
import room1 from '../assets/cartoon-img2.jfif'
import { Link } from 'react-router-dom'

function Navebar() {
  return (
    <div>
        <div className="parent-nave">

            <div className="child-nave">
                <div className='hd-nave'>
                <h3>LUXURY HOTEL</h3>
                </div>

                <div className="list1">
                 <ul>
                  <Link to={'/login'}><li className='li-1'>Exit</li></Link>
                   
                    </ul>
                  </div>
              </div>
              

              <h2 className='hd-bk'>Hotel Booking Images</h2>
              <div className="parent-room1">
              
              <div className="room1">
                <img src={room} alt="" className='card-img'/>
                <h3 className='price'>$ 2000*</h3>
                <h3 className='name'>SUPERIOR ROOM</h3>
                <Link to={"/book"}> <button className='btn-1'>Book Now</button></Link>
               
                </div>

                <div className="room1">
                <img src={room} alt="" className='card-img'/>
                <h3 className='price'>$ 2000*</h3>
                <h3 className='name'>DELUXE ROOM</h3>
                <Link to={"/book"}><button className='btn-1'>Book Now</button></Link>
                
                </div>

                <div className="room1">
                <img src={room} alt="" className='card-img'/>
                <h3 className='price'>$ 2000*</h3>
                <h3 className='name'>GUEST ROOM</h3>
                <Link to={"/book"}><button className='btn-1'>Book Now</button></Link>
                
                </div>

                <div className="room1">
                <img src={room} alt="" className='card-img'/>
                <h3 className='price'>$ 2000*</h3>
                <h3 className='name'>SINGLE ROOM</h3>
                <Link to={"/book"}><button className='btn-1'>Book Now</button></Link>
                
                </div>
              </div>
             </div>

       </div>
  )
}

export default Navebar