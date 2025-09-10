import React from 'react'
import './ConformList.css'
import { Link } from 'react-router-dom'

function ConformList({namee1,namee2,Email,national,contry,number,room1,bedtype,numberOf,check1,check2}) {
  return (
    <div>
         <div className="conform-parent">

            <div className="conform-child">

                <div className="conform-1">
                    <h1 className='hd-c'>ConformList*</h1>

                    <table border={1}>

                        <tr>
                            <td className='tb-c1'>s_no</td>
                            <td className='tb-c1'>Name</td>
                            <td className='tb-c1'>Email</td>
                            <td className='tb-c1'>Nationality*</td>
                            <td className='tb-c1'>Passport Coutry*</td>
                            <td className='tb-c1'>Phone Number</td>
                            <td className='tb-c1'>No.Of Rooms*</td>
                            <td className='tb-c1'>Check-In</td>
                            <td className='tb-c1'>Check-Out</td>
                            <td className='tb-c1'>Modify Options</td>
                            {/* <td className='tb-c1'>Bedding Type</td> */}
                        </tr>

                        <tr>
                            <td className='tb-c1'>1</td>
                            <td className='tb-c1'>{namee1}</td>
                            <td className='tb-c1'>{Email}</td>
                            <td className='tb-c1'>{national}</td>
                            <td className='tb-c1'>{contry}</td>
                            <td className='tb-c1'>{number}</td>
                           
                            {/* <td className='tb-c1'>{bedtype}</td> */}
                            <td className='tb-c1'>{numberOf}</td>
                            <td className='tb-c1'>{check1}</td>
                            <td className='tb-c1'>{check2}</td>

                            <td className='tb-c2'>
                                <button className='conform-btn'>Conform</button>
                                <button className='reject-btn'>Reject</button>
                            </td>
                        </tr>

                        <tr>
                            <td className='tb-c1'>2</td>
                            <td className='tb-c1'></td>
                            <td className='tb-c1'></td>
                            <td className='tb-c1'></td>
                            <td className='tb-c1'></td>
                            <td className='tb-c1'></td>
                            {/* <td className='tb-c1'></td> */}
                            {/* <td className='tb-c1'></td> */}
                            <td className='tb-c1'></td>
                            <td className='tb-c1'></td>
                            <td className='tb-c1'></td>

                            <td className='tb-c2'>
                                <button className='conform-btn'>Conform</button>
                                <button className='reject-btn'>Reject</button>
                            </td>

                        </tr>

                        <tr>
                            <td className='tb-c1'>3</td>
                            <td className='tb-c1'></td>
                            <td className='tb-c1'></td>
                            <td className='tb-c1'></td>
                            <td className='tb-c1'></td>
                            <td className='tb-c1'></td>
                            {/* <td className='tb-c1'></td> */}
                            {/* <td className='tb-c1'></td> */}
                            <td className='tb-c1'></td>
                            <td className='tb-c1'></td>
                            <td className='tb-c1'></td>

                            <td className='tb-c2'>
                                <button className='conform-btn'>Conform</button>
                                <button className='reject-btn'>Reject</button>
                            </td>
                        </tr>

                        <tr>
                            <td className='tb-c1'>4</td>
                            <td className='tb-c1'></td>
                            <td className='tb-c1'></td>
                            <td className='tb-c1'></td>
                            <td className='tb-c1'></td>
                            <td className='tb-c1'></td>
                            {/* <td className='tb-c1'></td> */}
                            {/* <td className='tb-c1'></td> */}
                            <td className='tb-c1'></td>
                            <td className='tb-c1'></td>
                            <td className='tb-c1'></td>

                            <td className='tb-c2'>
                                <button className='conform-btn'>Conform</button>
                                <button className='reject-btn'>Reject</button>
                            </td>
                        </tr>
                </table>
                 <Link to={'/'}><div className="ex">Exit</div></Link>
                 
                 
                   
               </div>
            </div>
         </div>
    </div>
  )
}

export default ConformList