import React from 'react';

//Author: Jaskirat
//Description: LAB-4 

const PostForm = ({ newPost, handleChange, handleSubmit }) => {
  return (
    <form onSubmit={handleSubmit}>
      <h2>Post Form</h2>
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={newPost.title}
        onChange={handleChange}
      />
      <br />
      <textarea
        name="body"
        placeholder="Body"
        value={newPost.body}
        onChange={handleChange}
      />
      <br />
      <button type="submit">Submit</button>
    </form>
  );
};

export default PostForm;