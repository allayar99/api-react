import React, { useEffect, useState } from "react";

const UsersWithPosts = () => {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const usersRes = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        const postsRes = await fetch(
          "https://jsonplaceholder.typicode.com/posts"
        );

        const usersData = await usersRes.json();
        const postsData = await postsRes.json();

        setUsers(usersData);
        setPosts(postsData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <h2>Loading...</h2>;

  return (
    <div>
      <h1>Users & Posts</h1>

      {users.map((user) => (
        <div key={user.id} style={{ border: "1px solid #ccc", margin: 10 }}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>

          <h4>Posts:</h4>
          <ul>
            {posts
              .filter((post) => post.userId === user.id)
              .map((post) => (
                <li key={post.id}>{post.title}</li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default UsersWithPosts;