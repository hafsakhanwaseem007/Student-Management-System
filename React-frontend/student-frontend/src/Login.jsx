    import { useState } from "react";
   import api from "./api/axios";
   import "./Login.css";
    function Login({onLogin}){


    const [email,Setemail] = useState("");
    const [password,Setpassword] = useState("");
   
    const handlesubmit=(e)=>{

    e.preventDefault();
    
   api.post("/login",{
    email:email,
    password:password
})
.then((response)=>{
    console.log(response.data);
    const token=response.data.token;
    console.log(token);

    localStorage.setItem("token",token);
    onLogin();
}).catch((error)=>{
    console.log(error.response?.data);
});

    };

    return(
        <>
        <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">Admin Login</h1>
        <form className="login-form" onSubmit={handlesubmit}>
          <input
            className="login-input"
            type="email"
            placeholder="Email"
            value={email}
            name="email"
            onChange={(e) => Setemail(e.target.value)}
            required
          />
          <input
            className="login-input"
            type="password"
            placeholder="Password"
            value={password}
            name="password"
            onChange={(e) => Setpassword(e.target.value)}
            required
          />
          <button className="login-button" type="submit">
            Login
          </button>
        </form>
      </div>
    </div>
        </>
    )
    };

    export default Login;