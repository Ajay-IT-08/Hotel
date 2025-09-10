import React from 'react';
import './ClgSideNave.css';
import GridViewRoundedIcon from '@mui/icons-material/GridViewRounded';
import SupervisedUserCircleRoundedIcon from '@mui/icons-material/SupervisedUserCircleRounded';
import ImageRoundedIcon from '@mui/icons-material/ImageRounded';
import ConfirmationNumberRoundedIcon from '@mui/icons-material/ConfirmationNumberRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import { Link } from 'react-router-dom';

function ClgSidenave() {
  return (
    <div className="home">
      <div className="flex-clg">
        <div className="prent-wrapper-clg">
          <div className="child-wrapper-clg">
            <div className="navebox-clg">
              <Link to="/dash">
                <button className="btn-clg-1">
                  <div className="icon-dash">
                    <GridViewRoundedIcon />
                    <span className="spaw">Dashboard</span>
                  </div>
                </button>
              </Link>

              <br />

              <Link to="/use">
                <button className="btn-clg-1">
                  <div className="icon-user1">
                    <SupervisedUserCircleRoundedIcon />
                    User List
                  </div>
                </button>
              </Link>

              <br />

              <Link to="/room">
                <button className="btn-clg-1">
                  <div className="icon-image">
                    <ImageRoundedIcon />
                    Upload Rooms
                  </div>
                </button>
              </Link>

              <br />

              <Link to="/conform">
                <button className="btn-clg-1">
                  <div className="icon-conform">
                    <ConfirmationNumberRoundedIcon />
                    Confirm List
                  </div>
                </button>
              </Link>
            </div>

            <br />

            <div className="navebox-clg">
              <Link to="/">
                <button className="btn-clg-1">
                  <div className="icon-logout">
                    <LogoutRoundedIcon />
                    Logout
                  </div>
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ClgSidenave;
