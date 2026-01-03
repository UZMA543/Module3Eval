import { useState } from "react";
import{useNavigate}from "react-router-dom"



constLogin =() =>{
const[email,setEmail] = useState("");
const[password,setPassword] = useState("");
constnavigate= useNavigate();

const handlelogin =(e) =>{
e.preventDefault();
}; if (email === "admin@gmail.com" && password === "admin123") {
navigate("/Admin");
localStorage.setItem('isAuthenticated', 'true'); 
   
} else {
    
}
};

return (
    
    <div className="login-container">
        <h2>Login</h2>
        <form onSubmit={handlelogin}>
            <div className="form-group">
                <label>Email:</label>
                <input 
                    type="email" 
                    className="form-control" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    required
                />
            </div>
            <div className="form-group">
                <label>Password:</label>
                <input 
                    type="password" 
                    className="form-control" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required
                />
            </div>
            <button type="login">Login</button>

        </form>
    </div>
);


export default Login;