import { useState, useEffect, useRef } from "react";
import SearchBar from "./components/SearchBar";
import UserList from "./components/UserList";
import RepoList from "./components/RepoList";
import { FaMoon, FaSun } from "react-icons/fa";
import useDebounce from "./customHooks/useDebounce";
import { searchUsers, getUserRepos } from "./services/githubService";

function App() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);

  const [users, setUsers] = useState([]);
  const [repos, setRepos] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [darkMode, setDarkMode] = useState(false);

  const repoRef = useRef(null);

  // Persist theme
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") setDarkMode(true);
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // Fetch users
  useEffect(() => {
    if (!debouncedQuery) {
      setUsers([]);
      return;
    }

    const fetchUsers = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await searchUsers(debouncedQuery);
        setUsers(data.items || []);
      } catch {
        setError("Error fetching users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [debouncedQuery]);

  // Fetch repos
  const handleUserClick = async (username) => {
    setLoading(true);
    setError("");
    setRepos([]);

    try {
      const data = await getUserRepos(username);
      setRepos(data);

      setTimeout(() => {
        repoRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } catch {
      setError("Error fetching repositories");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gray-50 text-black dark:bg-gray-900 dark:text-white transition">
        <h1 className="text-2xl font-bold text-center py-4 text-blue-600">
          GitHub Explorer
        </h1>

        <div className="flex justify-center mb-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center gap-2 px-4 py-2 rounded-md border bg-white dark:bg-gray-800 dark:text-white transition"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        <SearchBar onSearch={setQuery} />

        {loading && (
          <p className="text-center text-gray-500 mt-4">Loading...</p>
        )}

        {error && <p className="text-center text-red-500 mt-4">{error}</p>}

        {!loading && !error && (
          <>
            <UserList users={users} onUserClick={handleUserClick} />

            <div ref={repoRef}>
              <RepoList repos={repos} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
