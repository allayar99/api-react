import React, { useEffect, useState } from 'react'
import { Link } from 'react-router';
import styled from "styled-components";

const ApiConnect = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div>
      {users.map((user, index) => {
        return (
          <Card key={index}>
            <Link to={`/api/${user.id}`}>
            <p>{user.name}</p>
            <p>{user.username}</p>
            <p>{user.phone}</p>
            <p>{user.email}</p>
            <p>{user.website}</p>
            </Link>
          </Card>
        );
      })}
    </div>
  );
};

 const Card = styled.div`
    border: 1px solid lightgray;
    border-radius: 8px;
    padding: 10px;
    cursor: pointer;

`

export default ApiConnect;
