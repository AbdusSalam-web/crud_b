import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
const Home = () => {
  const [data, setData] = useState([]);
  const getBackendData = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/users`);
      setData(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  const handleDelete = async (id) => {
    try {
       await axios.delete(`http://localhost:5000/users/${id}`);
      getBackendData('/')
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getBackendData();
  }, []);
  return (
    <>
      {data &&
        data.map((item, i) => {
          return (
            <div key={i}>
              <p>User ID: {item.id}</p>
              <p>User Name: {item.name} </p>
              <p>User's Age: {item.age}</p>
              <div>
                <Link to={`/put/${item.id}`}>Edit User</Link>
                <button onClick={() => handleDelete(item.id)}>
                  Delete User
                </button>
              </div>
            </div>
          );
        })}
    </>
  );
};

export default Home;
