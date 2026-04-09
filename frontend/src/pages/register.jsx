import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({name:"", email:"", password:"", role:"buyer"});
  const navigate = useNavigate();

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});
  const handleSubmit = e => { 
    e.preventDefault(); 
    localStorage.setItem('loggedIn', 'true');
    localStorage.setItem('username', form.name);
    navigate("/gallery") 
  };

  return (
    <div style={{minHeight:"80vh", display:"flex", justifyContent:"center", alignItems:"center", background:"#0d0d0d", color:"#ffffff"}}>
      <form className="form" onSubmit={handleSubmit} style={{
        gap:"1rem",
        padding:"2rem",
        borderRadius:"20px",
        background:"#1a1a1a",
        boxShadow:"0 18px 40px rgba(0,0,0,0.5)",
        minWidth:"320px",
        border: "1px solid rgba(74,144,226,0.3)"
      }}>
        <h2 style={{textAlign:"center"}}>Create your IWACU Arts account</h2>
        <input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="Name" />
        <input className="form-input" name="email" value={form.email} onChange={handleChange} placeholder="Email" />
        <input className="form-input" type="password" name="password" value={form.password} onChange={handleChange} placeholder="Password" />
        <select className="form-select" name="role" value={form.role} onChange={handleChange}>
          <option value="artist">Artist</option>
          <option value="buyer">Collector</option>
        </select>
        <button type="submit" className="primary-btn">
          Register
        </button>
      </form>
    </div>
  )
}