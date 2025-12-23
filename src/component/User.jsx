import React from "react";

const User = ({ user }) => {
  const {
    avatar_url,
    followers,
    following,
    public_repos,
    name,
    login,
    created_at,
  } = user;

  const createdDate = new Date(created_at);
  return (
    <section className="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-2xl transition-all hover:shadow-blue-500/10">
      {/* profile image */}
      <div className="relative">
        <img
          className="w-32 h-32 rounded-full border-4 border-blue-500 p-1 mb-4 shadow-lg"
          src={avatar_url}
          alt={name}
        />
      </div>
      {/* user info */}
      <div className="text-center mb-6">
        <a
          className="text-2xl font-bold text-white hover:text-blue-400 transition-colors"
          target="_blank"
          href={`https://github.com/${login}`}
        >
          {name}
        </a>
        <p className="text-slate-400 text-sm mt-1">
          User joined on {""}
          {`${createdDate.getDate()} ${createdDate.toLocaleString("em-US", {
            month: "short",
          })} ${createdDate.getFullYear()}`}
        </p>
      </div>
      <div className="grid grid-cols-3 gap-3 w-full bg-slate-900/50 rounded-xl p-4 border border-slate-700">
        <div className="flex flex-col items-center">
          <p className="text-slate-400 text-xs uppercase font-semibold">
            Public Repos
          </p>
          <p className="text-xl font-bold text-blue-400">{public_repos}</p>
        </div>
        <div className="flex flex-col items-center">
          <p className="text-slate-400 text-xs uppercase font-semibold">
            Followers
          </p>
          <p className="text-xl font-bold text-blue-400">{followers}</p>
        </div>
        <div className="flex flex-col items-center">
          <p className="text-slate-400 text-xs uppercase font-semibold">
            Following
          </p>
          <p className="text-xl font-bold text-blue-400">{following}</p>
        </div>
      </div>
    </section>
  );
};

export default User;
