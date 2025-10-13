import React, { useState } from "react";
import "./css/LoginSignup.css";

const LoginSignup = () => {
  const [state, setState] = useState("Login");
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    email: "",
    phone_number: ""
  });

  const changeHandler = (e) => {
    setFormData({...formData, [e.target.name]:e.target.value})
  }

  const login = async () => {
    console.log("Login Function Executed", formData);

    try {
    const res = await fetch(`${process.env.REACT_APP_API_BASE_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json", // ✅ JSON is enough
        "Accept": "application/json"
      },
      body: JSON.stringify(formData),
    });

    const responseData = await res.json();

    if (responseData.success) {
      localStorage.setItem("auth-token", responseData.token);
      window.location.replace("/");
    } else {
      console.error("❌ Signup failed:", responseData.errors || responseData);
      alert(responseData.errors || "Login failed. Try again.");
    }
  } catch (err) {
    console.error("❌ Error during Login:", err);
    alert("Something went wrong. Please try again later.");
  }
  };

const signUp = async () => {
  console.log("Sign Up Function Executed", formData);

  try {
    const res = await fetch(`${process.env.REACT_APP_API_BASE_URL}/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json", // ✅ JSON is enough
        "Accept": "application/json"
      },
      body: JSON.stringify(formData),
    });

    const responseData = await res.json();

    if (responseData.success) {
      localStorage.setItem("auth-token", responseData.token);
      window.location.replace("/");
    } else {
      console.error("❌ Signup failed:", responseData.errors || responseData);
      alert(responseData.errors || "Signup failed. Try again.");
    }
  } catch (err) {
    console.error("❌ Error during signup:", err);
    alert("Something went wrong. Please try again later.");
  }
};


  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <h1>{state}</h1>

        <form
          onSubmit={(e) => {
            e.preventDefault(); // stop page reload
            state === "Login" ? login() : signUp();
          }}
        >
          <div className="loginsignup-fields">
            {state === "Sign Up" && <input type="text" name="username" value={formData.username} onChange={changeHandler}placeholder="Your Name" />}
            <input type="email" name="email" value={formData.email} onChange={changeHandler} placeholder="Email Address" />
            {state === "Sign Up" && <input type="tel" name="phone_number" value={formData.phone_number} onChange={changeHandler}placeholder="Phone Number" />}
            <input type="password" name='password' value={formData.password} onChange={changeHandler}placeholder="Password" />
          </div>
          <button type="submit">Continue</button>
        </form>

        {state === "Sign Up" ? (
          <p className="loginsignup-login">
            Already Have an account?{" "}
            <span onClick={() => setState("Login")}>Login</span>
          </p>
        ) : (
          <p className="loginsignup-login">
            Create an account?{" "}
            <span onClick={() => setState("Sign Up")}>Click Here</span>
          </p>
        )}

        <div className="loginsignup-agree">
          <input type="checkbox" id="agree" />
          <p>By continuing I agree to the terms of use & privacy policy.</p>
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
