import React from 'react'
import './UserList.css'
// import UserNav from './UserNav'
// import GroupAddRoundedIcon from '@mui/icons-material/GroupAddRounded';

function UserList() {
  return (
    <div className='component-call'>
          {/* <div className="call-comp">
        <UserNav/>
        </div> */}
        <div className="parent-user">
             
            <div className="child-user">

                    <div className="hd-user">
                        <h3 className='user-name'><div className="icon-name">User Management<span className='star'> *</span></div></h3>
                    </div>

                    <div className="list">
                        <div className="inp-ul">
                        <div className="Ul">Users List</div>

                        <div className="inp">
                        <input type="text" name="" id="" placeholder='Search' className='inp-1'/>
                        </div>
                        </div>
                            <table className='tabel'border={1}>
                                <tr>
                                    <td>Id</td>
                                    <td>Name</td>
                                    <td>Email</td>
                                    <td>Mobile</td>
                                    <td>Modify Options</td>
                                </tr>

                                <tr>
                                    <td>1</td>
                                    <td>Sub Admin</td>
                                    <td>subadmil@gmail.com</td>
                                    <td>905674838</td>

                                    <td className='modify-btns'>
                                           <button className='insert-btn'>Insert</button>
                                           <button className='delet-btn'>Delete</button>
                                    </td>
                                </tr>

                                <tr>
                                    <td>2</td>
                                    <td>book Admin</td>
                                    <td>admin@gmail.com</td>
                                    <td>9853462767</td>

                                    <td className='modify-btns'>
                                          <button className='insert-btn'>Insert</button>
                                          <button className='delet-btn'>Delete</button>
                                    </td>
                                </tr>
                            </table>
                    </div>
            </div>
            
        </div>
        
    </div>
  )
}

export default UserList