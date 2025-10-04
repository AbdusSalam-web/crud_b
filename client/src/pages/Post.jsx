import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoEyeOffSharp, IoEyeSharp } from "react-icons/io5";
import axios from "axios";
const Post = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [user, setUser] = useState({
    name: "",
    age: "",
    password: "",
  });
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`http://localhost:5000/users`, user);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <section>
        <form action="" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name">User Name:</label>
            <input
              type="text"
              name="name"
              value={user.name}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="age">User Age:</label>
            <input
              type="number"
              name="age"
              min={18}
              max={75}
              value={user.age}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="password">User Password:</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              minLength={10}
              maxLength={12}
              value={user.password}
              onChange={handleChange}
            />
            {showPassword ? (
              <IoEyeSharp onClick={() => setShowPassword(!showPassword)} />
            ) : (
              <IoEyeOffSharp onClick={() => setShowPassword(!showPassword)} />
            )}
          </div>
          <div>
            <button type="submit">Add User</button>
          </div>
        </form>
      </section>
    </>
  );
};

export default Post;
