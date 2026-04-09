export default function UserList({ users, onUserClick }) {
  if (!users.length) {
    return <p className="text-center text-gray-500 mt-4">No users found</p>;
  }

  console.log("Users list:", users);

  return (
    <div className="px-4 mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {users.map((user) => (
        <div
          key={user.id}
          onClick={() => {
            console.log("Selected user:", user.login);
            onUserClick(user.login);
          }}
          className="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm cursor-pointer hover:shadow-md hover:scale-[1.02] transition"
        >
          <img
            src={user.avatar_url}
            alt={user.login}
            className="w-12 h-12 rounded-full"
          />

          <p className="font-medium text-gray-800 dark:text-gray-200">
            {user.login}
          </p>
        </div>
      ))}
    </div>
  );
}
