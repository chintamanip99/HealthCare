import React, { Component } from 'react';
import Menu from './menu.component';
import axios from 'axios';

class AppointmentForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      doctor: sessionStorage.getItem("doctorid"),
      description: "",
      submitting: false
    };
  }

  handleSubmit = (e) => {
    e.preventDefault();
    const doctorId = parseInt(sessionStorage.getItem("doctorid"), 10);
    if (isNaN(doctorId)) {
      alert("No doctor selected. Please go back to the doctors list and choose a doctor.");
      return;
    }
    this.setState({ submitting: true });
    axios.post(
      window.API_URL + "/appointments/appointment/0",
      { 'doctor': doctorId, 'description': this.state.description },
      { 'headers': { 'Authorization': 'Token ' + sessionStorage.getItem('token') } }
    )
      .then(response => {
        this.setState({ submitting: false });
        if (response.status === 200) {
          alert("You have successfully sent appointment request to the doctor");
          this.props.history.push('/appointments');
        }
        else {
          alert("You have already booked an appointment with doctor / the form is wrongly filled!");
        }
      })
      .catch(error => {
        this.setState({ submitting: false });
        const data = error.response && error.response.data;
        alert("Some error occured: " + (data ? JSON.stringify(data) : error.message));
      });
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  }

  render() {
    return (
      <div className="hc-page">
        <Menu title="Book Appointment" />
        <main className="hc-main hc-main--center">
          <div className="hc-card hc-card--wide">
            <h2>{window.RECIEPT_MESSAGE}</h2>
            <p className="hc-sub">Tell the doctor what is troubling you.</p>
            <form className="hc-form" onSubmit={this.handleSubmit} id="appointment_form" autoComplete="off">
              <div className="hc-field">
                <label htmlFor="description">Enter your health complaint</label>
                <textarea className="hc-input" id="description" name="description" rows="4"
                  placeholder="Enter health complaint" value={this.state.description}
                  onChange={this.handleChange} required />
              </div>
              <div className="hc-actions">
                <button type="button" className="hc-btn hc-btn--ghost" onClick={() => this.props.history.push('/doctors')}>Back</button>
                <button type="submit" className="hc-btn" disabled={this.state.submitting}>
                  {this.state.submitting ? 'Sending…' : 'Submit'}
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    );
  }
}
export default AppointmentForm;
