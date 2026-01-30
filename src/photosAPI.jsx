import React, { useEffect, useState } from 'react'

const UsersWithPhotos = () => {
  const [users, setUsers] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    const fetchData = async () => {
      try {
           const usersRes = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        const postsRes = await fetch(
          "https://jsonplaceholder.typicode.com/photos"
        );

        const usersData = await usersRes.json();
        const postsData = await postsRes.json();
        
        setUsers(usersData);
        setPhotos(postsData);

      } catch (error) {
        console.error(err);
      } finally{
         setLoading(false);
      }
    };
    fetchData();
  }, [] );

 if (loading) return <h2>Loading...</h2>;
  return (
    <div>
       <h1>Users & Photos</h1>

       {users.map((user) => (
        <div key={user.id} style={{ border: "1px solid #ccc", margin: 10 }}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>

          <h4>Photos:</h4>
          <ul>
            {photos
              .filter((photo) => photo.userId === user.id)
              .map((photo) => (
                <li key={photo.id}>{photo.title}</li>
              ))}
          </ul>
        </div>
      ))}

    </div>
  )
}

export default UsersWithPhotos
