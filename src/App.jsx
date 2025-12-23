import React, { useEffect, useState } from "react";
import User from "./component/User";

const App = () => {
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState("thabo-nailana");
  const [userInfo, setUserInfo] = useState(null);
  const fetchUserInfo = async () => {
    try {
      const resp = await fetch(`https://api.github.com/users/${userName}`);
      const data = await resp.json();
      setUserInfo(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUserInfo();
  }, []);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 3000);
  }, []);

  if (loading) {
    return (
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center justify-center space-y-4 py-10">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <h2 className="text-slate-400 animate-pulse">fetching data...</h2>
        </div>
      </div>
    );
  }
  return (
    <section className="min-h-screen bg-slate-900 text-white flex flex-col items-center py-10 px-4">
      {/* header & search section */}
      <div className="w-full max-w-md bg-slate-800 p-6 rounded-2xl shadow-xl border border-slate-700 mb-8">
        <h2 className="text-2xl font-bold text-center mb-6 bg-linear-to-r from-blue-400 to-emerald-400 bg-clip-text capitalize text-transparent">
          github profile finder
        </h2>
        <div className="flex flex-col gap-4">
          <input
            className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-white placeholder-slate-400"
            type="text"
            name="search-by-username"
            placeholder="Search Github Username"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />
          <button
            className="w-full bg-blue-600 hover:bg-blue-500 font-semibold py-3 rounded-lg transition-colors shadow-lg active:scale-95 cursor-pointer"
            onClick={() => fetchUserInfo()}
          >
            search
          </button>
        </div>
      </div>
      <div className="w-full max-w-md">
        {userInfo ? <User user={userInfo} /> : null}
      </div>
    </section>
  );
};

export default App;
