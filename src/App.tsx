import React, { useState, useEffect } from 'react';
import { Terminal, Database, Users, Trophy, Activity, ExternalLink, ChevronRight, Code } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const API_ENDPOINTS = [
  { path: '/api/teams', description: 'Get all BPL teams', icon: Users, color: 'text-blue-400' },
  { path: '/api/players', description: 'Get all BPL players', icon: Activity, color: 'text-green-400' },
  { path: '/api/standings', description: 'Get current points table', icon: Trophy, color: 'text-yellow-400' },
  { path: '/api/logs', description: 'Get server operation logs', icon: Terminal, color: 'text-purple-400' },
  { path: '/api/health', description: 'Check API health status', icon: Activity, color: 'text-red-400' },
];

export default function App() {
  const [logs, setLogs] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'docs' | 'logs'>('docs');

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await fetch('/api/logs');
        const data = await res.json();
        setLogs(data);
      } catch (err) {
        console.error('Failed to fetch logs', err);
      }
    };

    fetchLogs();
    const interval = setInterval(fetchLogs, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-300 font-sans selection:bg-blue-500/30">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Database className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-bold text-xl tracking-tight text-white">BPL Cricket API</h1>
          </div>
          <nav className="flex gap-1 bg-white/5 p-1 rounded-full">
            <button
              onClick={() => setActiveTab('docs')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeTab === 'docs' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'hover:bg-white/5'
              }`}
            >
              Documentation
            </button>
            <button
              onClick={() => setActiveTab('logs')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeTab === 'logs' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'hover:bg-white/5'
              }`}
            >
              Live Logs
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {activeTab === 'docs' ? (
            <motion.div
              key="docs"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <section className="space-y-4">
                <h2 className="text-3xl font-bold text-white tracking-tight">API Reference</h2>
                <p className="text-gray-400 max-w-2xl leading-relaxed">
                  Welcome to the BPL Cricket API. This service provides real-time data for teams, players, and match standings. 
                  Use the endpoints below to integrate BPL data into your applications.
                </p>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {API_ENDPOINTS.map((endpoint) => (
                  <a
                    key={endpoint.path}
                    href={endpoint.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-blue-500/50 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-xl bg-black/40 ${endpoint.color}`}>
                        <endpoint.icon className="w-6 h-6" />
                      </div>
                      <ExternalLink className="w-5 h-5 text-gray-600 group-hover:text-blue-400 transition-colors" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
                      {endpoint.path}
                      <ChevronRight className="w-4 h-4 text-gray-600 group-hover:translate-x-1 transition-transform" />
                    </h3>
                    <p className="text-sm text-gray-400">{endpoint.description}</p>
                  </a>
                ))}
              </div>

              <section className="p-8 bg-blue-600/5 border border-blue-500/20 rounded-3xl space-y-6">
                <div className="flex items-center gap-3">
                  <Code className="w-6 h-6 text-blue-400" />
                  <h3 className="text-xl font-bold text-white">Quick Start</h3>
                </div>
                <div className="bg-black rounded-xl p-4 font-mono text-sm overflow-x-auto border border-white/5">
                  <code className="text-blue-400">curl</code>
                  <code className="text-white"> {window.location.origin}/api/teams</code>
                </div>
                <p className="text-sm text-gray-400">
                  All responses are returned in JSON format. No authentication is required for public endpoints.
                </p>
              </section>
            </motion.div>
          ) : (
            <motion.div
              key="logs"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold text-white tracking-tight">Server Logs</h2>
                <div className="flex items-center gap-2 text-xs font-mono text-green-500">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  LIVE
                </div>
              </div>
              
              <div className="bg-black border border-white/10 rounded-2xl p-6 font-mono text-sm h-[600px] overflow-y-auto shadow-2xl">
                {logs.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-gray-600 italic">
                    Waiting for logs...
                  </div>
                ) : (
                  <div className="space-y-2">
                    {logs.map((log, i) => (
                      <div key={i} className="flex gap-4 border-b border-white/5 pb-2 last:border-0">
                        <span className="text-gray-600 shrink-0">{i + 1}</span>
                        <span className="text-blue-400/80 shrink-0">[{log.match(/\[(.*?)\]/)?.[1] || ''}]</span>
                        <span className="text-gray-300 break-all">{log.replace(/\[.*?\]\s/, '')}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="max-w-6xl mx-auto px-6 py-12 border-t border-white/10 mt-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-gray-500">
          <p>© 2026 BPL Cricket API. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
