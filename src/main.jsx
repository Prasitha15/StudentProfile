import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'

// Initialize default data if not exists
const defaultData = {
   name: 'Prasitha',
    degree: 'B.Tech',
    branch: 'Information Technology',
    semesterGPA: { sem1: 8.14, sem2: 7.65, sem3: 7.68, sem4: 8.09 },
    schoolName: 'S.B.O.A Matriculation and Higher Secondary School',
    class11Percent: 75,
    class12Percent: 76
};

if (!localStorage.getItem('studentProfile')) {
  localStorage.setItem('studentProfile', JSON.stringify(defaultData));
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)