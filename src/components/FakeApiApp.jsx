import React, { useEffect, useState } from 'react';
// Form component to add new posts
import PostForm from './PostForm';
// Component for displaying posts
import PostsContainer from './PostsContainer';

//Author: Jaskirat
//Description: LAB-4 


// This component handlesrendering posts, adding new ones, and fetching from the fake API
const FakeApiApp = () => {
  // for showing loading message while fetching posts
  const [data, setData] = useState([]);
  // for showing loading message while fetching posts
  const [loading, setLoading] = useState(true);
  const [newPost, setNewPost] = useState({ title: '', body: '' });

   // Fetching 5 posts from the fake API when the component loads
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
      .then((res) => res.json())
      .then((posts) => {
        // for Saving posts 
        setData(posts);
        // to Stop showing loading message
        setLoading(false);
      });
  }, []);

  // for Updating form input values 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewPost((prev) => ({ ...prev, [name]: value }));
  };

  // for handling form submission when we clicks "Submit"

  const handleSubmit = (e) => {
  e.preventDefault();

  // This only add post if both fields are filled
  if (newPost.title && newPost.body) {
    const fakeId = Date.now();
    const postToAdd = { ...newPost, id: fakeId };
    // for adding new post to the top of the list
    setData((prev) => [postToAdd, ...prev]);
    // for clearing the form fields
    setNewPost({ title: '', body: '' });
  }
};

  return (
    <div className="content-wrapper">
      <h1>Jaskirat Fake API App</h1>
     
      {/* for Rendering the form and pass values and functions to control it */}
      <PostForm
        newPost={newPost}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
      />

      {/* forShowing loading message or the list of posts */}
      {loading ? <p>Loading posts...</p> : <PostsContainer data={data} />}
    </div>
  );
};

export default FakeApiApp;