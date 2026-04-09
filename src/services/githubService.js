import axios from "axios";

const API = "https://api.github.com";

export async function searchUsers(query) {
  try {
    const res = await axios.get(`${API}/search/users?q=${query}`);
    return res.data;
  } catch (error) {
    throw new Error("Error fetching users");
  }
}

export async function getUserRepos(username) {
  try {
    const res = await axios.get(`${API}/users/${username}/repos`);
    return res.data;
  } catch (error) {
    throw new Error("Error fetching repos");
  }
}
