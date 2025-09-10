import React, { useState } from 'react'
import './Booking.css'
import ConformList from './ConformList'
import { Link } from 'react-router-dom'

function Booking1() {
  const[name1,setName1]=useState("")
  const[name2,setName2]=useState("")
  const[mail,setMail]=useState("")
  const[nation,setNation]=useState("")
  const[pasport,setPasport]=useState("")
  const[phone,setPhone]=useState("")
  const[room,setRoom]=useState("")
  const[bedding,setBedding]=useState("")
  const[room2,setRoom2]=useState("")
  const[checkin,setCheckin]=useState("")
  const[checkout,setCheckout]=useState("")
   


  const[submit,setSub]=useState(false)

const power =(e)=>{
  e.preventDefault()
  setSub(true)
}

  return (
    <div>
        <div className="booking-parent">
        {submit ? (<ConformList namee1={name1} namee2={name2} Email={mail} national={nation} contry={pasport} number={phone} room1={room} bedtype={bedding} numberOf={room2} check1={checkin} check2={checkout}/>):(<form action="" onSubmit={power}>
        <h2 className='res'>RESERVATION</h2>
            <div className="book-child">


                 {/* <div className="child-1">
                   
                 </div> */}
                <br />

                 <div className="main-child-1">
                     <h4 className='h-1'>PERSONAL INFORMATION</h4>
                    <br />
                    <label htmlFor="" className='lab'>First Name</label>
                    {/* <br /> */}
                    <input type="text" className='inp-b1' placeholder='My Name' onChange={(e)=>setName1(e.target.value)}/>
                     <br />

                     <label htmlFor="" className='lab'>Last Name</label>
                     {/* <br /> */}
                     <input type="text" name="" id=""  className='inp-b1' placeholder='Last Name' onChange={(e)=>setName2(e.target.value)}/>
                     <br />

                     <label htmlFor="" className='lab'>Email</label>  
                     {/* <br /> */}
                     <input type="text" name="" id="" placeholder='email@email.com'className='inp-b1' onChange={(e)=>setMail(e.target.value)}/> 
                     <br />
                      
                     <label htmlFor="" className='lab'>Nationality*</label>
                      <select name="" id="" className='inp-b1' onChange={(e)=>setNation(e.target.value)}>
                        <option value=""></option>
                        <option value="">Indian</option>
                        <option value="">Non Indian</option>
                        </select> 
                     <br />
                     
                     <label htmlFor=""className='lab'>Passsport Country</label>
                     {/* <br /> */}
                     <select name="" id="" className='inp-b1' onChange={(e)=>setPasport(e.target.value)}>
                        <option value=""></option>
                        <option value="">Napal</option>
                        <option value="">Ammerica</option>
                        <option value="">Landon</option>
                        <option value="">Sri Lankan</option>
                        <option value="">Singapore</option>
                     </select>
                     <br />

                     <label htmlFor=" " className='lab'>Phone Number</label>
                     {/* <br /> */}
                     <input type="text" placeholder='Enter Phone Number' className='inp-b1' onChange={(e)=>setPhone(e.target.value)}/>
                     <br />
                </div>

                {/* Reservation Information */}

                <div className="main-child-2">
                    <h4 className='h-1'>RESERVATION INFOMATION</h4>
                    <br />
                     
                     <label htmlFor="" className='lab'>Type Of Room</label>
                     {/* <br /> */}
                      <select name="" id="" className='inp-b1' onChange={(e)=>setRoom(e.target.value)}>
                        <option value=""></option>
                        <option value="">SUPERIOR ROOM</option>
                        <option value="">DELUXE ROOM</option>
                        <option value="">GUEST ROOM</option>
                        <option value="">SINGLE ROOM</option>
                      </select>
                     <br />
                     
                     <label htmlFor="" className='lab'>Bedding Type</label>
                     {/* <br /> */}
                     <select name="" id="" className='inp-b1' onChange={(e)=>setBedding(e.target.value)}>
                        <option value=""></option>
                        <option value="">Single</option>
                        <option value="">Double</option>
                        <option value="">Triple</option>
                        <option value="">Quad</option>
                        <option value="">None</option>
                     </select>
                     <br />

                     <label htmlFor="" className='lab'>NO.of Rooms*</label>
                     {/* <br /> */}
                     <input type="number" className='inp-b1' onChange={(e)=>setRoom2(e.target.value)}/>
                     <br />

                     <label htmlFor="" className='lab'>Check-in</label>
                     {/* <br /> */}
                     <input type="text" name="" id="" placeholder='mm/dd/yyyy' className='inp-b1' onChange={(e)=>setCheckin(e.target.value)}/>
                     <br />

                     <label htmlFor="" className='lab'>Check-out</label>
                     {/* <br /> */}

                     <input type="text" placeholder='mm/dd/yyyy' className='inp-b1' onChange={(e)=>setCheckout(e.target.value)}/>
                     <br />
                          
                          <div className="" style={{display:"flex" , gap:20}}>
                     <button className='btn-book'onChange={submit}>Book Now</button>

                     <div className="btn-ex">
                     <Link to={"/user"} ><button className='btn-Exit'>Exit</button></Link>
                     </div>
                      </div>
                     <br />
                </div>
            </div>

            </form>)}
        
           </div>
     </div>
    
  )
}

export default Booking1