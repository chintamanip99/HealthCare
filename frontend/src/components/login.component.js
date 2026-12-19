// import React, { Component } from 'react';
// import axios from 'axios';

// const SIGNUP_FIELDS = [
//   { name: 'username',   label: 'Username',        type: 'text',     auto: 'username' },
//   { name: 'email',      label: 'Email',           type: 'email',    auto: 'email' },
//   { name: 'password',   label: 'Password',        type: 'password', auto: 'new-password' },
//   { name: 'password2',  label: 'Password again',  type: 'password', auto: 'new-password' },
//   { name: 'first_name', label: 'First name',      type: 'text',     auto: 'given-name' },
//   { name: 'last_name',  label: 'Last name',       type: 'text',     auto: 'family-name' },
//   { name: 'age',        label: 'Age',       type: 'number',   auto: 'off', min: 1, inputMode: 'numeric' },
//   { name: 'birthdate',  label: 'Birth date',      type: 'text',     auto: 'bday', placeholder: 'DD/MM/YYYY' },
//   { name: 'gender',     label: 'Gender',          type: 'text',     auto: 'sex' },
//   { name: 'phone',      label: 'Phone number',    type: 'tel',      auto: 'tel', inputMode: 'tel' },
//   { name: 'address',    label: 'Address',         type: 'text',     auto: 'street-address', full: true },
// ];

// class Login extends Component {
//   constructor(props) {
//     super(props)
//     sessionStorage.clear()
//     this.state = {
//       mode: 'signin',
//       username: '',
//       password: '',
//       password2: '',
//       age: '',
//       email: '',
//       phone: '',
//       first_name: '',
//       last_name: '',
//       birthdate: '',
//       gender: '',
//       address: '',
//       isLoggedIn: false,
//       errors: [],
//     }
//   }

//   handleChange = (e) => {
//     this.setState({ [e.target.name]: e.target.value })
//   }

//   errorOccured = (status, err, message) => {
//     this.setState(prev => ({
//       errors: [...prev.errors, { id: Date.now() + Math.random(), status: status, error: err, message: message }]
//     }))
//   }

//   deleteError = (id) => {
//     this.setState(prev => ({ errors: prev.errors.filter(error => error.id !== id) }))
//   }

//   setMode = (mode) => this.setState({ mode: mode, errors: [] })

//   handleSubmit = (e) => {
//     e.preventDefault();
//     axios.post(window.API_URL + "/profiles/login_user/", { 'username': this.state.username.trim(), 'password': this.state.password })
//       .then(response => {
//         if (response.status === 200) {
//           if (response.data.status === 404) {
//             this.errorOccured(404, response.data.error.error, "Invalid Username or Password")
//           }
//           else {
//             this.setState({ isLoggedIn: true })
//             sessionStorage.setItem('token', response.data.token);
//             this.props.history.push('/appointments');
//           }
//         }
//         else {
//           this.errorOccured(500, "error occurred", "Unknown error occurred")
//         }
//       })
//       .catch(error => {
//         if (error.response && error.response.status === 400) {
//           this.errorOccured(400, "Login failed", "Invalid username or password. Check capital letters and spaces.")
//         } else {
//           this.errorOccured(500, "error occurred", error.message)
//         }
//       });
//   }

//   handleSubmit1 = (e) => {
//     e.preventDefault();
//     this.setState({ errors: [] });
//     axios.post(window.API_URL + "/profiles/register_patient/",
//       {
//         'username': this.state.username.trim(),
//         'password': this.state.password,
//         'password2': this.state.password2,
//         'age': this.state.age,
//         'email': this.state.email,
//         'phone': this.state.phone,
//         'first_name': this.state.first_name,
//         'last_name': this.state.last_name,
//         'birthdate': this.state.birthdate,
//         'gender': this.state.gender,
//         'address': this.state.address,
//       })
//       .then(response => {
//         if (response.status === 200) {
//           const data = response.data || {};
//           if (data.token) {
//             alert("Patient Sign Up successful, login to proceed");
//             this.setState({ mode: 'signin', password: '', password2: '' });
//           }
//           else {
//             // The API answers 200 with { field: [messages] } when validation fails
//             Object.keys(data).forEach(field => {
//               const msg = Array.isArray(data[field]) ? data[field].join(' ') : String(data[field]);
//               this.errorOccured(400, field, msg);
//             });
//           }
//         }
//         else {
//           this.errorOccured(500, "error occurred", "Unknown error occurred");
//         }
//       })
//       .catch(error => {
//         this.errorOccured(500, "Please fill the form correctly (age should be greater than 0)", error.message);
//       });
//   }

//   renderErrors() {
//     return this.state.errors.map(error => (
//       <div key={error.id} className="hc-alert" role="alert">
//         <div className="hc-alert-body">
//           <div><strong>{error.error}</strong></div>
//           <div>{error.message}</div>
//         </div>
//         <button type="button" aria-label="Dismiss" onClick={() => this.deleteError(error.id)}>&times;</button>
//       </div>
//     ));
//   }

//   render() {
//     const signin = this.state.mode === 'signin';

//     return (
//       <div className="hc-page">
//         <main className="hc-main hc-main--center">
//           <div className={"hc-card " + (signin ? "hc-card--narrow" : "hc-card--wide")}>
//             <div className="hc-card-head">
//               <h1>HealthCare PVT Ltd.</h1>
//             </div>

//             <div className="hc-tabs" role="tablist">
//               <button type="button" role="tab" aria-selected={signin}
//                 className={"hc-tab" + (signin ? " is-active" : "")} onClick={() => this.setMode('signin')}>
//                 {window.SIGN_IN_MESSAGE || 'Sign In'}
//               </button>
//               <button type="button" role="tab" aria-selected={!signin}
//                 className={"hc-tab" + (!signin ? " is-active" : "")} onClick={() => this.setMode('signup')}>
//                 {window.SIGN_UP_MESSAGE || 'Sign Up'}
//               </button>
//             </div>

//             {this.renderErrors()}

//             {signin ? (
//               <>
//                 <form className="hc-form" onSubmit={this.handleSubmit} id="login_form">
//                   <div className="hc-field">
//                     <label htmlFor="username">Username</label>
//                     <input className="hc-input" type="text" id="username" name="username" autoComplete="username"
//                       autoCapitalize="none" autoCorrect="off" spellCheck="false"
//                       placeholder="username" value={this.state.username} onChange={this.handleChange} required />
//                   </div>
//                   <div className="hc-field">
//                     <label htmlFor="password">Password</label>
//                     <input className="hc-input" type="password" id="password" name="password" autoComplete="current-password"
//                       placeholder="password" value={this.state.password} onChange={this.handleChange} required />
//                   </div>
//                   <button type="submit" className="hc-btn hc-btn--center">Log in</button>
//                 </form>
//                 <p className="hc-sub" style={{ margin: '16px 0 8px', textAlign: 'center' }}>Are you a doctor?</p>
//                 <a className="hc-btn hc-btn--ghost hc-btn--block" target="_blank" rel="noopener noreferrer"
//                   href={window.API_URL + '/admin/'}>Doctor Login</a>
//               </>
//             ) : (
//               <form className="hc-form" onSubmit={this.handleSubmit1} id="signup_form">
//                 <div className="hc-grid">
//                   {SIGNUP_FIELDS.map(f => (
//                     <div key={f.name} className={"hc-field" + (f.full ? " hc-span-2" : "")}>
//                       <label htmlFor={"su_" + f.name}>{f.label}</label>
//                       <input className="hc-input" id={"su_" + f.name} name={f.name} type={f.type}
//                         autoComplete={f.auto} inputMode={f.inputMode}
//                         autoCapitalize={(f.name === 'username' || f.name === 'email') ? 'none' : undefined}
//                         autoCorrect={(f.name === 'username' || f.name === 'email') ? 'off' : undefined} min={f.min}
//                         placeholder={f.placeholder || f.label.toLowerCase()}
//                         value={this.state[f.name]} onChange={this.handleChange} required />
//                     </div>
//                   ))}
//                 </div>
//                 <button type="submit" className="hc-btn hc-btn--block">Sign Up</button>
//               </form>
//             )}
//           </div>
//         </main>
//       </div>
//     )
//   }
// }
// export default Login;




import React, { Component } from 'react';
import axios from 'axios';

const UserIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
  </svg>
);
const LockIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);
const EyeIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
  </svg>
);
const EyeOffIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" /><line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

// Input with a leading icon and an optional show/hide-password button
const IconInput = ({ icon, isPassword, children }) => {
  const [visible, setVisible] = React.useState(false);
  return (
    <div className="hc-input-wrap">
      <span className="hc-input-icon">{icon}</span>
      {children(isPassword && visible ? 'text' : undefined)}
      {isPassword && (
        <button type="button" className="hc-eye" onClick={() => setVisible(v => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'} aria-pressed={visible}>
          {visible ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      )}
    </div>
  );
};

const SIGNUP_FIELDS = [
  { name: 'username',   label: 'Username',        type: 'text',     auto: 'username' },
  { name: 'email',      label: 'Email',           type: 'email',    auto: 'email' },
  { name: 'password',   label: 'Password',        type: 'password', auto: 'new-password' },
  { name: 'password2',  label: 'Password again',  type: 'password', auto: 'new-password' },
  { name: 'first_name', label: 'First name',      type: 'text',     auto: 'given-name' },
  { name: 'last_name',  label: 'Last name',       type: 'text',     auto: 'family-name' },
  { name: 'age',        label: 'Age',       type: 'number',   auto: 'off', min: 1, inputMode: 'numeric' },
  { name: 'birthdate',  label: 'Birth date',      type: 'text',     auto: 'bday', placeholder: 'DD/MM/YYYY' },
  { name: 'gender',     label: 'Gender',          type: 'text',     auto: 'sex' },
  { name: 'phone',      label: 'Phone number',    type: 'tel',      auto: 'tel', inputMode: 'tel' },
  { name: 'address',    label: 'Address',         type: 'text',     auto: 'street-address', full: true },
];

class Login extends Component {
  constructor(props) {
    super(props)
    sessionStorage.clear()
    this.state = {
      mode: 'signin',
      username: '',
      password: '',
      password2: '',
      age: '',
      email: '',
      phone: '',
      first_name: '',
      last_name: '',
      birthdate: '',
      gender: '',
      address: '',
      isLoggedIn: false,
      errors: [],
    }
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value })
  }

  errorOccured = (status, err, message) => {
    this.setState(prev => ({
      errors: [...prev.errors, { id: Date.now() + Math.random(), status: status, error: err, message: message }]
    }))
  }

  deleteError = (id) => {
    this.setState(prev => ({ errors: prev.errors.filter(error => error.id !== id) }))
  }

  setMode = (mode) => this.setState({ mode: mode, errors: [] })

  handleSubmit = (e) => {
    e.preventDefault();
    axios.post(window.API_URL + "/profiles/login_user/", { 'username': this.state.username.trim(), 'password': this.state.password })
      .then(response => {
        if (response.status === 200) {
          if (response.data.status === 404) {
            this.errorOccured(404, response.data.error.error, "Invalid Username or Password")
          }
          else {
            this.setState({ isLoggedIn: true })
            sessionStorage.setItem('token', response.data.token);
            this.props.history.push('/appointments');
          }
        }
        else {
          this.errorOccured(500, "error occurred", "Unknown error occurred")
        }
      })
      .catch(error => {
        if (error.response && error.response.status === 400) {
          this.errorOccured(400, "Login failed", "Invalid username or password. Check capital letters and spaces.")
        } else {
          this.errorOccured(500, "error occurred", error.message)
        }
      });
  }

  handleSubmit1 = (e) => {
    e.preventDefault();
    this.setState({ errors: [] });
    axios.post(window.API_URL + "/profiles/register_patient/",
      {
        'username': this.state.username.trim(),
        'password': this.state.password,
        'password2': this.state.password2,
        'age': this.state.age,
        'email': this.state.email,
        'phone': this.state.phone,
        'first_name': this.state.first_name,
        'last_name': this.state.last_name,
        'birthdate': this.state.birthdate,
        'gender': this.state.gender,
        'address': this.state.address,
      })
      .then(response => {
        if (response.status === 200) {
          const data = response.data || {};
          if (data.token) {
            alert("Patient Sign Up successful, login to proceed");
            this.setState({ mode: 'signin', password: '', password2: '' });
          }
          else {
            // The API answers 200 with { field: [messages] } when validation fails
            Object.keys(data).forEach(field => {
              const msg = Array.isArray(data[field]) ? data[field].join(' ') : String(data[field]);
              this.errorOccured(400, field, msg);
            });
          }
        }
        else {
          this.errorOccured(500, "error occurred", "Unknown error occurred");
        }
      })
      .catch(error => {
        this.errorOccured(500, "Please fill the form correctly (age should be greater than 0)", error.message);
      });
  }

  renderErrors() {
    return this.state.errors.map(error => (
      <div key={error.id} className="hc-alert" role="alert">
        <div className="hc-alert-body">
          <div><strong>{error.error}</strong></div>
          <div>{error.message}</div>
        </div>
        <button type="button" aria-label="Dismiss" onClick={() => this.deleteError(error.id)}>&times;</button>
      </div>
    ));
  }

  render() {
    const signin = this.state.mode === 'signin';

    return (
      <div className="hc-page">
        <main className="hc-main hc-main--center">
          <div className={"hc-card " + (signin ? "hc-card--narrow" : "hc-card--wide")}>
            <div className="hc-card-head">
              <h1>HealthCare PVT Ltd.</h1>
            </div>

            <div className="hc-tabs" role="tablist">
              <button type="button" role="tab" aria-selected={signin}
                className={"hc-tab" + (signin ? " is-active" : "")} onClick={() => this.setMode('signin')}>
                {window.SIGN_IN_MESSAGE || 'Sign In'}
              </button>
              <button type="button" role="tab" aria-selected={!signin}
                className={"hc-tab" + (!signin ? " is-active" : "")} onClick={() => this.setMode('signup')}>
                {window.SIGN_UP_MESSAGE || 'Sign Up'}
              </button>
            </div>

            {this.renderErrors()}

            {signin ? (
              <>
                <form className="hc-form" onSubmit={this.handleSubmit} id="login_form">
                  <div className="hc-field">
                    <label htmlFor="username">Username</label>
                    <IconInput icon={<UserIcon />}>
                      {() => (
                        <input className="hc-input hc-input--icon" type="text" id="username" name="username" autoComplete="username"
                          autoCapitalize="none" autoCorrect="off" spellCheck="false"
                          placeholder="username" value={this.state.username} onChange={this.handleChange} required />
                      )}
                    </IconInput>
                  </div>
                  <div className="hc-field">
                    <label htmlFor="password">Password</label>
                    <IconInput icon={<LockIcon />} isPassword>
                      {(typeOverride) => (
                        <input className="hc-input hc-input--icon hc-input--eye" type={typeOverride || 'password'} id="password" name="password" autoComplete="current-password"
                          autoCapitalize="none" autoCorrect="off" spellCheck="false"
                          placeholder="password" value={this.state.password} onChange={this.handleChange} required />
                      )}
                    </IconInput>
                  </div>
                  <button type="submit" className="hc-btn hc-btn--center">Log in</button>
                </form>
                <p className="hc-sub" style={{ margin: '16px 0 8px', textAlign: 'center' }}>Are you a doctor?</p>
                <a className="hc-btn hc-btn--ghost hc-btn--block" target="_blank" rel="noopener noreferrer"
                  href={window.API_URL + '/admin/'}>Doctor Login</a>
              </>
            ) : (
              <form className="hc-form" onSubmit={this.handleSubmit1} id="signup_form">
                <div className="hc-grid">
                  {SIGNUP_FIELDS.map(f => (
                    <div key={f.name} className={"hc-field" + (f.full ? " hc-span-2" : "")}>
                      <label htmlFor={"su_" + f.name}>{f.label}</label>
                      {(f.name === 'username' || f.type === 'password') ? (
                        <IconInput icon={f.name === 'username' ? <UserIcon /> : <LockIcon />} isPassword={f.type === 'password'}>
                          {(typeOverride) => (
                            <input className={"hc-input hc-input--icon" + (f.type === 'password' ? " hc-input--eye" : "")} id={"su_" + f.name} name={f.name} type={typeOverride || f.type}
                              autoComplete={f.auto}
                              autoCapitalize="none" autoCorrect="off" spellCheck="false"
                              placeholder={f.placeholder || f.label.toLowerCase()}
                              value={this.state[f.name]} onChange={this.handleChange} required />
                          )}
                        </IconInput>
                      ) : (
                        <input className="hc-input" id={"su_" + f.name} name={f.name} type={f.type}
                        autoComplete={f.auto} inputMode={f.inputMode}
                        autoCapitalize={(f.name === 'username' || f.name === 'email') ? 'none' : undefined}
                        autoCorrect={(f.name === 'username' || f.name === 'email') ? 'off' : undefined} min={f.min}
                        placeholder={f.placeholder || f.label.toLowerCase()}
                        value={this.state[f.name]} onChange={this.handleChange} required />
                      )}
                    </div>
                  ))}
                </div>
                <button type="submit" className="hc-btn hc-btn--block">Sign Up</button>
              </form>
            )}
          </div>
        </main>
      </div>
    )
  }
}
export default Login;

