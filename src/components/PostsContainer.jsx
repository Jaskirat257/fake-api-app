import React from 'react';
import PostCard from './PostCard';

//Author: Jaskirat
//Description: LAB-4 

const PostsContainer = ({ data }) => {
  return (
    <div>
      <h2>Posts</h2>
      {data.map((post) => (
        <PostCard key={post.id} title={post.title} body={post.body} />
      ))}
    </div>
  );
};

export default PostsContainer;