function Leaderboard(){
  const users = [
    { name: "Taniya Payal", rank: "#6987" },
    { name: "Aakash Kumar", rank: "#6988" },
    { name: "Utkarsh Singh", rank: "#6989" },
  ];

  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-md text-white">
      <h3 className="text-sm text-gray-400 mb-4">Your Rank</h3>
      <ul className="space-y-3">
        {users.map((user, index) => (
          <li key={index} className="flex justify-between">
            <span>{user.name}</span>
            <span className="text-blue-400">{user.rank}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Leaderboard;