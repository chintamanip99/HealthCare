import React, { Component } from 'react';
import Menu from './menu.component';
import ResponsiveTable from './responsivetable.component';
import axios from 'axios';

class Doctors extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: true,
      rows: [],
      columns: [
        { label: 'First Name', field: 'first_name' },
        { label: 'Last Name', field: 'last_name' },
        { label: 'Email', field: 'email' },
        { label: 'Doctor Type', field: 'doctortype' },
        { label: 'Phone Number', field: 'phone' },
        { label: 'Description', field: 'description', wide: true },
      ]
    };
  }

  handleBook = (row) => {
    if (row.doctorUserId == null) {
      alert("This doctor profile has no linked user account, so an appointment can't be booked.");
      return;
    }
    sessionStorage.setItem('doctorid', row.doctorUserId);
    this.props.history.push('/appointmentform');
  }

  update_rows = (response) => {
    try {
      const rows = (response || []).map(element => ({
        email: element.user ? element.user.email : "",
        first_name: element.user ? element.user.first_name : "",
        last_name: element.user ? element.user.last_name : "",
        doctortype: (element.doctortype && element.doctortype.doctortype) || "Not specified",
        phone: element.phone,
        description: element.description,
        doctorUserId: element.user ? element.user.id : null
      }));
      this.setState({ rows: rows, loading: false });
    }
    catch (error) {
      this.setState({ loading: false });
      alert("error occurred " + error.toString());
    }
  }

  componentDidMount = () => {
    if (!sessionStorage.getItem('token')) {
      this.props.history.push('/');
      return;
    }
    axios.get(window.API_URL + '/profiles/doctors/', { 'headers': { 'Authorization': "Token " + sessionStorage.getItem('token') } })
      .then(response => {
        if (response.status === 200) {
          this.update_rows(response.data.results);
        }
        else {
          this.setState({ loading: false });
          alert("Unknown Error Occurred");
        }
      })
      .catch(error => {
        this.setState({ loading: false });
        alert("error occurred " + error.toString());
      });
  }

  render() {
    return (
      <div className="hc-page">
        <Menu title="Doctors" />
        <main className="hc-main">
          <h2 className="hc-title">Doctors</h2>
          <ResponsiveTable
            columns={this.state.columns}
            rows={this.state.rows}
            action={{ label: 'Book Appointment', onClick: this.handleBook }}
            emptyMessage={this.state.loading ? 'Loading doctors…' : 'No doctors found.'}
          />
        </main>
      </div>
    );
  }
}
export default Doctors;
