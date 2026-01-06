import React, { useState } from 'react'
import axios from 'axios';

function Form() {
    const[name,setName] = useState("");
    const[message,setMessage] = useState("");

    const handleNameChange = (e) => setName(e.target.value);
    const handlechangeMassage = (e) => setMessage(e.target.value);

    const handleSubmit = async (e)=>{
        e.preventDefault();
            console.log(name,message)
            const formname = name.trim();
            const formMessage = message.trim();
            if(formname == '' || formMessage == ''){
                 alert("Please enter Both field") 
                 return;
            }
            if(formname.length < 3){
                alert("Name must be atleast 3 Character long");
                return;
            }
            if(formMessage.length < 5){
                alert("Message must be atleast 8 character long")
                return;
            }
            const response = await axios.post('https://accijob-pager-default-rtdb.asia-southeast1.firebasedatabase.app/message.json',
                {
                    name : name,
                    message : message
                }
            )
           setName('');
           setMessage('');
            
    }

  return (
   <div className="form-container">
     <form>
        <div className="form-header">
        Send Message to Tarun
     </div>
     <div className="form-input">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
        <path stroke-linecap="round" stroke-linejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        </svg>
        <input type="text" placeholder='Name' onChange={handleNameChange} value={name}/>
     </div>
     <div className="form-input">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
</svg>
        <input type="text" placeholder='message' onChange={handlechangeMassage} value={message} />
     </div>
     <div className="form-btn">
        <button onClick={handleSubmit}>Submit</button>
     </div>
     </form>
   </div>
  )
}

export default Form