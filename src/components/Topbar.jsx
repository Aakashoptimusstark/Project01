function Topbar(){
  return (
    <div className="flex justify-between items-center bg-gray-800 text-white px-6 py-4 shadow-md">
      <h2 className="text-xl font-semibold">Hello, Aakash 👋</h2>
      <div className="flex gap-4 items-center">
        <span className="bg-blue-500 px-3 py-1 rounded-full text-sm">Pro</span>
        <img
          src="https://ui-avatars.com/api/?name=Aakash+Kumar"
          alt="profile"
          className="w-10 h-10 rounded-full border-2 border-blue-500"
        />
      </div>
    </div>
  );
};

export default Topbar;