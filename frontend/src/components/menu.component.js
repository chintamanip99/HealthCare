import React, { Component } from 'react';
import { NavLink, withRouter } from 'react-router-dom';
import axios from 'axios';

// Responsive top bar:
//  - < 768px : brand/title + hamburger that opens a full-screen overlay
//  - >= 768px: brand/title + inline links
class Menu extends Component {
  constructor(props) {
    super(props);
    this.state = { open: false };
  }

  componentDidMount() {
    document.addEventListener('keydown', this.onKey);
  }

  componentWillUnmount() {
    document.removeEventListener('keydown', this.onKey);
    document.body.style.overflow = '';
  }

  onKey = (e) => {
    if (e.key === 'Escape' && this.state.open) this.closeNav();
  }

  openNav = () => {
    document.body.style.overflow = 'hidden';
    this.setState({ open: true });
  }

  closeNav = () => {
    document.body.style.overflow = '';
    this.setState({ open: false });
  }

  handleLogout = (e) => {
    e.preventDefault();
    axios.post(
      window.API_URL + '/profiles/logout/',
      {},
      { headers: { 'Authorization': "Token " + sessionStorage.getItem('token') } }
    )
      .catch(error => {
        console.log("Logout error: " + error.toString());
      })
      .finally(() => {
        // Always clear the local session, even if the server call fails
        sessionStorage.clear();
        document.body.style.overflow = '';
        // HashRouter-safe: works on localhost and on sub-path hosting (e.g. GitHub Pages)
        this.props.history.push('/');
      });
  }

  render() {
    const { open } = this.state;
    const title = this.props.title || 'HealthCare PVT Ltd';
    return (
      <>
      <header className="hc-topbar">
        <button type="button" className="hc-burger" aria-label="Open menu"
          aria-expanded={open} aria-controls="hc-overlay" onClick={this.openNav}>&#9776;</button>

        <h1 className="hc-brand">{title}</h1>

        <nav className="hc-nav-inline" aria-label="Main">
          <NavLink to="/appointments" activeClassName="active">Appointments</NavLink>
          <NavLink to="/doctors" activeClassName="active">Doctors</NavLink>
          <button type="button" onClick={this.handleLogout}>Logout</button>
        </nav>
      </header>

      {/* kept outside <header>: its backdrop-filter would otherwise trap this fixed overlay */}
        <div id="hc-overlay" className={"hc-overlay" + (open ? " is-open" : "")}
          role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open}>
          <button type="button" className="hc-overlay-close" aria-label="Close menu" onClick={this.closeNav}>&times;</button>
          <NavLink to="/appointments" activeClassName="active" onClick={this.closeNav}>Appointments</NavLink>
          <NavLink to="/doctors" activeClassName="active" onClick={this.closeNav}>Doctors</NavLink>
          <button type="button" className="hc-overlay-link" onClick={this.handleLogout}>Logout</button>
        </div>
      </>
    );
  }
}

export default withRouter(Menu);
