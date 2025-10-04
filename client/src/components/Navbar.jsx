import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <nav>
        <div className="logo">Company Logo</div>
        <div>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/post">Add User</NavLink>
          <NavLink to="/put">Edit User</NavLink>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
