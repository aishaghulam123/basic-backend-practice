// DB mein sirf file name hota hai, uska poora url banata hai
export const imageUrl = (name) =>
  name ? `${import.meta.env.VITE_IMAGE_URL}/${name}` : "";
