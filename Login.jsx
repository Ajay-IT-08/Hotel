import React, { useState } from 'react'
import "./Login.css"
import { Link } from 'react-router-dom'

function Admin1() {
   const [Con,SetCon]=useState(true)
   const [Con1,SetCon1]=useState(true)

   const adminClick=()=>{
      SetCon(false)
   }

   const adminClick1=()=>{
      SetCon1(false)
   }
  return (
     <div className="Head">
        <div className="Admin_Login">
        
        {Con ? (<div className="main_admin">
         <h1 className='ad-us'>Admin Login</h1>
        <button onClick={adminClick} className='admin-1'>Admin</button>
        </div>
         ) : (
            <div className="admin">
         <h1 className='ad-us'>Admin Login</h1>
         
         <label htmlFor="" className='labs'>E-Mail </label>
         <input type="text" className='inp'/>
         
         <label htmlFor="" className='labs'>Password</label>
         <input type="password" name="" id="" className='inp'/>
 
         <div className="">
          <p><input type="checkbox" name="" id="" />Remember me</p>
          <p><u className='labs'>Forgot Password?</u></p>
         </div>
         <Link to={'/dash'}> <button>Login</button></Link>
        
        </div>
         )}
        </div>
        {Con1 ? (
         <div className="User_Login">
         <h1 className='ad-us'>User Login</h1>
         <button onClick={adminClick1} className='user-1'>User</button>
         </div>
        ) : (
         <div className="User">
         <h1 className='ad-us'>User Login</h1>
         
         <label htmlFor="" className='labs'> E-Mail </label>
         <input type="text" className='inp'/>
         
         <label htmlFor="" className='labs'>Password</label>
         <input type="password" name="" id="" className='inp'/>
 
         <div className="">
          <p><input type="checkbox" name="" id="" />Remember me</p>
          <p><u className='labs'>Forgot Password?</u></p>
         </div>
          
          <Link to={'/user'}> <button>Login</button></Link>
         
        
        </div>
        )}
     </div>
  )
}

export default Admin1

