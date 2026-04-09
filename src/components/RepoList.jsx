import { useState, useEffect } from "react";

export default function RepoList({ repos }) {
  const [sortBy, setSortBy] = useState("");
  const [language, setLanguage] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const reposPerPage = 6;

  if (!repos.length) {
    return (
      <p className="text-center text-gray-500 mt-4">
        Select a user to view repositories
      </p>
    );
  }

  let filteredRepos = language
    ? repos.filter((repo) => repo.language === language)
    : repos;

  if (sortBy === "stars") {
    filteredRepos = [...filteredRepos].sort(
      (a, b) => b.stargazers_count - a.stargazers_count,
    );
  } else if (sortBy === "forks") {
    filteredRepos = [...filteredRepos].sort(
      (a, b) => b.forks_count - a.forks_count,
    );
  }

  const startIndex = (currentPage - 1) * reposPerPage;
  const currentRepos = filteredRepos.slice(
    startIndex,
    startIndex + reposPerPage,
  );

  const totalPages = Math.ceil(filteredRepos.length / reposPerPage);

  const languages = [
    ...new Set(repos.map((repo) => repo.language).filter(Boolean)),
  ];

  useEffect(() => {
    setCurrentPage(1);
  }, [sortBy, language]);

  console.log("Current Page:", currentPage);

  return (
    <div className="px-4 mt-6">
      <div className="flex flex-wrap gap-3 justify-between mb-4">
        <select
          value={sortBy}
          onChange={(e) => {
            console.log("Sort selected:", e.target.value);
            setSortBy(e.target.value);
          }}
          className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-black dark:text-white"
        >
          <option value="">Sort By</option>
          <option value="stars">Stars</option>
          <option value="forks">Forks</option>
        </select>

        <select
          value={language}
          onChange={(e) => {
            console.log("Language selected:", e.target.value);
            setLanguage(e.target.value);
          }}
          className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-black dark:text-white"
        >
          <option value="">All Languages</option>
          {languages.map((lang, i) => (
            <option key={i} value={lang}>
              {lang}
            </option>
          ))}
        </select>
      </div>
{/* card */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {currentRepos.map((repo) => (
          <div
            key={repo.id}
            className="p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm hover:shadow-md transition"
          >
            <h3 className="font-semibold text-lg text-blue-600">{repo.name}</h3>

            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Stars: {repo.stargazers_count} | Forks: {repo.forks_count}
            </p>

            {repo.description && (
              <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">
                {repo.description}
              </p>
            )}

            {repo.language && (
              <span className="inline-block mt-3 px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-black dark:text-white rounded">
                {repo.language}
              </span>
            )}
          </div>
        ))}
      </div>
     
      <div className="flex justify-center items-center gap-4 mt-6">
        <button
          onClick={() => setCurrentPage((prev) => prev - 1)}
          disabled={currentPage === 1}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span className="text-sm">
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={() => setCurrentPage((prev) => prev + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
