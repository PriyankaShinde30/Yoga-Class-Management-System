import API from "./api";

export const loginUser = async (phone, password) => {
  const res = await API.post("/auth/login", {
    phone,
    password,
  });

  return res.data;
};
