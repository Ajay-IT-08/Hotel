import React from 'react'
import './Edit.css'
import { Link } from 'react-router-dom'

function Edits() {
  return (
    <div>

        <div className="parent-edit">

            <div className="child-edit">
                <h2 className='lab-h'>Room Content Edit Page</h2>
                 <label htmlFor="" >Room Name :</label>
                 <input type="text" name="" id="" placeholder='Change Room name'  className='lab-E'/>
              <br />
                 <label>Images :</label>
                 <input type="file" placeholder='Change Room Image' className='lab-E '/>
              <br />    
                 <label htmlFor="">Price :</label>
                 <input type="text" name="" id="" placeholder='Change Price' className='lab-E'/>
              <br />
                 <label htmlFor="">Room Type :</label>
                 <input type="text" placeholder='Change Room Type' className='lab-E'/>

                <div className="ex-con-btn">
               <button className='con-1'>Conform</button>
               <Link to={"/room"}>
               <button className='EX-1'>Exit</button>
               </Link>
               </div>

            </div>
        </div>
    </div>
  )
}

export default Edits