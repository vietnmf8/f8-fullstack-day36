/* Đường dẫn đến trang Profile */
export const getProfilePath = (username) => {
  const cleanUsername = username?.startsWith("@")
    ? username.slice(1)
    : username;

  return `/@${cleanUsername.toLowerCase()}`;
};

/* Đường dẫn đến trang chi tiết bài Posts */
export const getPostDetailPath = (username, postId) => {
  const cleanUsername = username?.startsWith("@")
    ? username.slice(1)
    : username;

  return `/@${cleanUsername.toLowerCase()}/post/${postId}`;
};
