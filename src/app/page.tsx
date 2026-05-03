"use client";

import React, { useState } from 'react';
import { Github, ExternalLink, Star, GitFork, User, Code, Mail } from 'lucide-react';

interface Repo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
}

interface UserData {
  name: string;
  bio: string;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
}

export default function Home() {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState<UserData | null>(null);
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchPortfolio = async () => {
    if (!username) return;
    setLoading(true);
    setError("");
    try {
      const userRes = await fetch(`https://api.github.com/users/${username}`);
      if (!userRes.ok) throw new Error("User not found");
      const userJson = await userRes.json();
      setUserData(userJson);

      const repoRes = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`);
      const repoJson = await repoRes.json();
      setRepos(repoJson);
    } catch (err: any) {
      setError(err.message);
      setUserData(null);
      setRepos([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen p-8 md:p-24 bg-black text-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
            Dev Portfolio Generator
          </h1>
          <p className="text-gray-400 text-lg mb-8">Enter your GitHub username to generate a professional portfolio.</p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <input
              type="text"
              placeholder="GitHub Username (e.g., shawnie117)"
              className="bg-gray-900 border border-gray-800 rounded-lg px-6 py-3 w-full md:w-80 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <button
              onClick={fetchPortfolio}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50"
            >
              {loading ? "Generating..." : "Generate Portfolio"}
            </button>
          </div>
          {error && <p className="text-red-500 mt-4">{error}</p>}
        </div>

        {userData && (
          <div className="animate-in fade-in duration-700">
            {/* Hero Section */}
            <div className="bg-gray-900/50 border border-gray-800 rounded-3xl p-8 mb-12 flex flex-col md:flex-row items-center gap-8">
              <img 
                src={userData.avatar_url} 
                alt={userData.name} 
                className="w-32 h-32 rounded-full border-4 border-blue-500/30"
              />
              <div className="text-center md:text-left">
                <h2 className="text-3xl font-bold mb-2">{userData.name || username}</h2>
                <p className="text-gray-400 mb-4 max-w-xl">{userData.bio || "Full Stack Developer passionate about building impactful software."}</p>
                <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm">
                  <span className="flex items-center gap-1 text-gray-300"><Code className="w-4 h-4" /> {userData.public_repos} Repos</span>
                  <span className="flex items-center gap-1 text-gray-300"><User className="w-4 h-4" /> {userData.followers} Followers</span>
                  <a href={userData.html_url} target="_blank" className="text-blue-400 hover:underline flex items-center gap-1">
                    <Github className="w-4 h-4" /> GitHub
                  </a>
                </div>
              </div>
            </div>

            {/* Repositories */}
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <Star className="w-6 h-6 text-yellow-500" /> Featured Projects
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {repos.map((repo) => (
                <div key={repo.id} className="bg-gray-900 border border-gray-800 p-6 rounded-2xl hover:border-blue-500/50 transition-all group">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-xl font-bold text-blue-400 group-hover:text-blue-300 transition-colors">{repo.name}</h4>
                    <a href={repo.html_url} target="_blank"><ExternalLink className="w-5 h-5 text-gray-500 hover:text-white" /></a>
                  </div>
                  <p className="text-gray-400 text-sm mb-6 line-clamp-2">
                    {repo.description || "No description provided."}
                  </p>
                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span className="bg-gray-800 px-3 py-1 rounded-full">{repo.language || "Markdown"}</span>
                    <div className="flex gap-4">
                      <span className="flex items-center gap-1"><Star className="w-3 h-3" /> {repo.stargazers_count}</span>
                      <span className="flex items-center gap-1"><GitFork className="w-3 h-3" /> {repo.forks_count}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer / Contact */}
            <div className="mt-20 pt-12 border-t border-gray-900 text-center">
              <p className="text-gray-500 mb-4">Generated via Dev Portfolio Generator</p>
              <div className="flex justify-center gap-6">
                <Github className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer" />
                <Mail className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer" />
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
