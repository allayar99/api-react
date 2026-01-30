import React, { useEffect, useState } from 'react'
import styled from 'styled-components';
import loadgif from "../src/assets/loadgif.gif"

const Commentsapi = () => {

const [users, setUser] = useState([]);
const [search, setSearch] = useState("");
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

useEffect(() => {
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://jsonplaceholder.typicode.com/comments");
      if (!res.ok) {
        throw new Error("Failed to fetch users api");
      }
      const data = await res.json();
      setUser(data);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  fetchUsers();
}, []);

const filteredUser = users.filter((user) => {
  const keyword = search.toLowerCase();
  return (
    user.name.toLowerCase().includes(keyword) ||
    user.email.toLowerCase().includes(keyword)
  );
});

return ( 
  <div style={{ padding: "5px 20px" }}>
    <h1>User List</h1>
    <input 
      type="text" 
      placeholder="search user"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

    {loading && <img src={loadgif} alt="loading..." />}
    {filteredUser.length === 0 && <h2>No user found</h2>}
    {filteredUser.map((user) => (
      <Card key={user.id}>
        <p>{user.name}</p>
        <p>{user.username}</p>
        <p>{user.phone}</p>
        <p>{user.email}</p>
        <p>{user.website}</p>
      </Card>
    ))}
  </div>
);
};

const Card = styled.div`
  border: 1px solid lightgray;
  border-radius: 8px;
  padding: 10px;
  cursor: pointer;
`;

export default Commentsapi;
