import React from 'react';
// bootstrap first so our stylesheet (imported after) wins any conflict
import 'bootstrap/dist/css/bootstrap.min.css';
import './css/responsive.css';
import './App.css';
import Menu from './components/menu.component.js';
import Login from './components/login.component.js';
import Doctors from './components/doctors.component.js';
import Appointments from './components/appointments.component';
import AppointmentForm from './components/appointmentform.component';
import { HashRouter, Route } from 'react-router-dom';

function App() {
  return (
    <HashRouter>
      <div className="App">
        <Route exact path='/menu' component={Menu}></Route>
        <Route exact path='/appointments' component={Appointments}></Route>
        <Route exact path='/doctors' component={Doctors}></Route>
        <Route exact path='/appointmentform' component={AppointmentForm}></Route>
        <Route exact path='/' component={Login}></Route>
      </div>
    </HashRouter>
  );
}

export default App;
