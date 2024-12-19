import React, { Component } from 'react'; // Import React and Component to create a class component
import { Link } from 'react-router-dom'; // Import Link for navigation between pages
import '../App.css'; // Import the CSS file for styling
import logo from "../Resources/Logo.png"; // Import the logo image for the header

class Header extends Component {
  render() {
    return (
      <header className="Header">
        {/* Main container for the header */}
        <nav> 
          <div className="logo">
            {/* Logo container */}
            <Link to="/"> {/* Wrap the logo in a Link to make it clickable */}
              <img src={logo} alt="Logo" /> {/* Display the logo image */}
            </Link>
          </div>

          {/* Navigation links for the app */}
          <ul className="nav-list">
            <li><Link to="/">Diary</Link></li> {/* Link to the Diary page (root route) */}
            <li><Link to="/stats">Stats</Link></li> {/* Link to the Stats page */}
            <li><Link to="/metrics">Profile</Link></li> {/* Link to the Profile (Metrics) page */}
          </ul>
        </nav>

        {/* Horizontal rule for styling, with rounded edges */}
        <hr className="rounded" />
      </header>
    );
  }
}

export default Header; // Export the Header component to be used in other parts of the app
