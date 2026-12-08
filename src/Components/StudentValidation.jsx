import React, { useState } from 'react'

export const StudentValidation = () => {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {

        e.preventDefault();

        let newErrors = {};
        
        if (name.trim() === "") {
            newErrors.name = "Name is required";
        }

          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = "Enter a valid email";
        }

          if (!/^[0-9]{10}$/.test(phone)) {
            newErrors.phone = "Phone must contain exactly 10 digits";
        }

        if (password.lenght < 8) {
            newErrors.password = "Password must be at least 8 characters long";
        }

        setError(newErrors);

        if(Object.keys(newErrors).lenght === 0) {
            setSubmitted(true);
        } else {
            setSubmitted(false);
        }
    };
  return (
    <div> <h1>Student Registration</h1>
    <form onSubmit={handleSubmit}>

    <label>Name:</label>
    <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
    {error.name && <span>{error.name}</span>}

    <label>Email:</label>
    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
    {error.email && <span>{error.email}</span>}

    <label>Phone:</label>
    <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
    {error.phone && <span>{error.phone}</span>}

    <label>Password:</label>
    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
    {error.password && <span>{error.password}</span>}

    <button type="submit">Register</button>

       </form>
    </div>
  )
}
