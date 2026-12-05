import React, { Component } from 'react';
import Menu from './menu.component';
import ResponsiveTable from './responsivetable.component';
import axios from 'axios';

class Appointments extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: true,
      rows: [],
      columns: [
        { label: 'Health Complaint', field: 'description', wide: true },
        { label: "Doctor's Prescription", field: 'prescription', wide: true },
        { label: 'Appointment Date Time', field: 'datetime' },
        {
          label: 'Meeting Link', field: 'meeting_link',
          render: (row) => row.meeting_link
            ? <a className="hc-link" href={row.meeting_link} target="_blank" rel="noopener noreferrer">Join meeting</a>
            : '—'
        },
        { label: 'Doctor Name', field: 'doctor' },
        { label: 'Doctor Specialization', field: 'doctortype' },
      ]
    };
  }

  update_rows = (response) => {
    try {
      const rows = (response || []).map(element => ({
        description: element.description,
        prescription: element.prescription,
        datetime: element.datetime,
        meeting_link: element.meeting_link,
        doctor: (element.doctor && element.doctor.user)
          ? element.doctor.user.first_name + " " + element.doctor.user.last_name
          : "Unknown",
        doctortype: (element.doctor && element.doctor.doctortype && element.doctor.doctortype.doctortype) || "Not specified"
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
    axios.get(window.API_URL + '/appointments/appointment/0', { 'headers': { 'Authorization': "Token " + sessionStorage.getItem('token') } })
      .then(response => {
        if (response.status === 200) {
          this.update_rows(response.data.data);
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
        <Menu title="Appointments" />
        <main className="hc-main">
          <h2 className="hc-title">Appointments</h2>
          <ResponsiveTable
            columns={this.state.columns}
            rows={this.state.rows}
            emptyMessage={this.state.loading ? 'Loading appointments…' : 'You have no appointments yet.'}
          />
        </main>
      </div>
    );
  }
}
export default Appointments;
