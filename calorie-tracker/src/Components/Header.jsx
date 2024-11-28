import React, { Component } from 'react';
import { Link } from 'react-router-dom'; // Import Link for navigation
import '../App.css'; // Import the CSS file
import logo from "../Resources/Logo.png";

class Header extends Component {
  render() {
    return (
      <header className="Header">
        <nav>
          <div className="logo">
            <Link to="/"> {/* Wrap the logo in a Link */}
              <img src={logo} alt="Logo" />
            </Link>
          </div>

          <ul className="nav-list">
            <li><Link to="/">Diary</Link></li> {/* Link to Log page */}
            <li><Link to="/stats">Stats</Link></li> {/* Link to Stats page */}
            <li><Link to="/metrics">Profile</Link></li> {/* Link to Metrics page */}
          </ul>
        </nav>
        
        <hr className="rounded" />
      </header>
    );
  }
}

export default Header;
