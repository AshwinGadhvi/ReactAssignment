// User authentication and data management
export const registerUser = (data) => {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const existingUser = users.find(user => user.email === data.email);
  
  if (existingUser) {
    throw new Error("User already exists");
  }
  
  const newUser = {
    ...data,
    id: Date.now(),
    createdAt: new Date().toISOString(),
    posts: [] // Initialize empty posts array
  };
  
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(newUser));
  return newUser;
};

export const loginUser = (email, password) => {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find(user => user.email === email && user.password === password);
  
  if (user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
    return user;
  }
  return null;
};

export const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem("currentUser"));
};

export const updateUser = (data) => {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  
  const updatedUsers = users.map(user => 
    user.id === currentUser.id ? { ...user, ...data } : user
  );
  
  const updatedUser = { ...currentUser, ...data };
  
  localStorage.setItem("users", JSON.stringify(updatedUsers));
  localStorage.setItem("currentUser", JSON.stringify(updatedUser));
  
  return updatedUser;
};

export const logoutUser = () => {
  localStorage.removeItem("currentUser");
};

// Posts CRUD operations
export const getPosts = () => {
  const user = getCurrentUser();
  return user?.posts || [];
};

export const addPost = (post) => {
  const user = getCurrentUser();
  if (!user) return null;
  
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const newPost = {
    ...post,
    id: Date.now(),
    createdAt: new Date().toISOString()
  };
  
  const updatedUser = {
    ...user,
    posts: [...user.posts, newPost]
  };
  
  const updatedUsers = users.map(u => 
    u.id === user.id ? updatedUser : u
  );
  
  localStorage.setItem("users", JSON.stringify(updatedUsers));
  localStorage.setItem("currentUser", JSON.stringify(updatedUser));
  
  return newPost;
};

export const updatePost = (postId, updatedData) => {
  const user = getCurrentUser();
  if (!user) return null;
  
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const updatedPosts = user.posts.map(post =>
    post.id === postId ? { ...post, ...updatedData, updatedAt: new Date().toISOString() } : post
  );
  
  const updatedUser = { ...user, posts: updatedPosts };
  
  const updatedUsers = users.map(u => 
    u.id === user.id ? updatedUser : u
  );
  
  localStorage.setItem("users", JSON.stringify(updatedUsers));
  localStorage.setItem("currentUser", JSON.stringify(updatedUser));
  
  return updatedPosts.find(post => post.id === postId);
};

export const deletePost = (postId) => {
  const user = getCurrentUser();
  if (!user) return false;
  
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const updatedPosts = user.posts.filter(post => post.id !== postId);
  
  const updatedUser = { ...user, posts: updatedPosts };
  
  const updatedUsers = users.map(u => 
    u.id === user.id ? updatedUser : u
  );
  
  localStorage.setItem("users", JSON.stringify(updatedUsers));
  localStorage.setItem("currentUser", JSON.stringify(updatedUser));
  
  return true;
};