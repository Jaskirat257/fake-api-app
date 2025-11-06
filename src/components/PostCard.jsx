import React from 'react';

//Author: Jaskirat
//Description: LAB-4 

const PostCard = ({ title, body }) => {
  return (
    <div style={{ border: '1px solid gray', margin: '10px', padding: '10px' }}>
      <h3>{title}</h3>
      <p>{body}</p>
    </div>
  );
};

export default PostCard;