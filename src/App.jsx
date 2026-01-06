import React from 'react'
import Form from './Component/Form'
import MessageList from './Component/MessageList'
import "./App.css";


function App() {
  return (
    <div className='app'>
      <div className="container">
        <div className="shap_1"></div>
        <div className="shap_2"></div>
        <Form/>
      </div>
      <MessageList/>
    </div>
  )
}

export default App