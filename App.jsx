 

 
import './App.css';
import React from 'react'; 
import { Route, Routes, useLocation } from 'react-router-dom';

// Importing your components
import Admin1 from './RoomProject/Login';
import Dashboard1 from './RoomProject/Dashboard';
import ClgSidenave from './RoomProject/ClgSideNave';
import UserList from './RoomProject/UserList';
import Clg2 from './RoomProject/ClgPro/roomeImg';
import Booking1 from './RoomProject/Booking';
import ConformList from './RoomProject/ConformList';
import Home1 from './RoomProject/Home';
import UserPage from './RoomProject/navbar';
import User from './RoomProject/navbar';
import Navebar from './RoomProject/navbar';
import Edits from './RoomProject/Edit';
 

function App() {
  const location = useLocation();  // Correctly using the `useLocation` hook here

  return (
    <div>
      {/* Display Home1 only if the current path is '/' */}
      {  location.pathname === "/" &&<Home1 />}
      {location.pathname === "/login" && <Admin1/>}
       {location.pathname === "/user" && <Navebar/>}
       {location.pathname === "/book" && <Booking1/>}
        {location.pathname ==="/edit" && <Edits/>}
      

      <div className="app-parent" style={{ display: 'flex' }}>
        <div className="nav">
          <ClgSidenave />
          {/* <Navebar/> */}
          {/* <UserPage/> */}
        </div>

        <div className="routes">
          <Routes>
            <Route path='/dash' element={<Dashboard1 />} />
            <Route path='/use' element={<UserList />} />
            <Route path='/room' element={<Clg2 />} />
            <Route path='/book' element={<Booking1 />} />
            <Route path='/conform' element={<ConformList />} />
            <Route path='/login' element={<Admin1 />} />
            <Route path='/user' element={<Navebar/>}/>
            {/* <Route path='/edit' element={<Edits/>}/> */}
            {/* Add any other routes here */}
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;


 