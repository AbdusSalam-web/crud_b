import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Edit = () => {
  const { id } = useParams();
  const [edit, setEdit] = useState({
    name: "",
    age: "",
  });
  const navigate = useNavigate();
  const getEditData = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/users/${id}`);
      setEdit({
        name: response.data[0].name,
        age: response.data[0].age,
      });
    } catch (error) {
      console.log(error);
    }
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEdit({ ...edit, [name]: value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/users/${id}`, edit);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getEditData();
  }, [id]);
  return (
    <>
      <section>
        <form action="" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name">User Name:</label>
            <input
              type="text"
              name="name"
              id="name"
              value={edit.name}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="number">User Age:</label>
            <input
              type="number"
              name="age"
              id="age"
              value={edit.age}
              onChange={handleChange}
            />
          </div>
          <button type="submit">Update</button>
        </form>
      </section>
    </>
  );
};

export default Edit;
