import React, { useState } from "react";
import {useDispatch} from "react-redux"
import { createUser } from "../features/userDetailSlice";
import { useNavigate } from "react-router-dom";
function Create() {
  const [users, setUsers] = useState({});
  const navigate=useNavigate();
  const dispatch=useDispatch();
  const getUserData = (e) => {
    setUsers({ ...users, [e.target.name]: e.target.value });
    console.log(users);
  };
  const handleSubmit=(e)=>{
    e.preventDefault();
    dispatch(createUser(users));
    navigate("/read")
  }
  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
      <div>
        
        <label htmlFor="sizesInputSmall" className="form-label">
          Name
        </label>
        <input
          className="form-control form-control-sm"
          name="name"
          type="text"
          id="sizesInputSmall"
          placeholder="enter Name"
          aria-label="Small input example"
          onChange={getUserData}
        />
      </div>
      /
      <div>
        <label htmlFor="sizesInputDefault" className="form-label">
          Email
        </label>
        <input
          className="form-control"
          type="text"
          name="email"
          id="sizesInputDefault"
          placeholder="Default input"
          aria-label="Default input example"
          onChange={getUserData}
        />
      </div>
      <div>
        <label htmlFor="sizesInputLarge" className="form-label">
          Age
        </label>
        <input
          className="form-control form-control-lg"
          age="age"
          type="text"
          id="sizesInputLarge"
          placeholder="Large input"
          aria-label="Large input example"
          onChange={getUserData}
        />
      </div>
      <div className="form-field" >
        <input className="radio" name="gender" type="radio" value="Male" id="radioLabel" onChange={getUserData}/>
        <label htmlFor="radioLabel">Male</label>
      </div>
      <div className="form-field">
        <input className="radio" name="gender" type="radio" value="Female" id="radioLabel2" onChange={getUserData}/>
        <label htmlFor="radioLabel2">Female</label>
      </div>
      <button type="submit" className="btn btn-primary">
        Submit
      </button>
      </form>
    </div>
  );
}

export default Create;
