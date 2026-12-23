import axiosPublic from "./axiosPublic";

const axiosSecure = axiosPublic.create({
  withCredentials: true,
  maxRedirects: 0,
});

export default axiosSecure;
