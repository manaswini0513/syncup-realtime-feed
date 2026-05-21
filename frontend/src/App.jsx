import { useEffect, useState } from "react";
import {
  Activity,
  Bell,
  Moon,
  BarChart3,
  Users,
  Settings,
  Radio,
} from "lucide-react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function App() {
  const [feeds, setFeeds] = useState([]);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("dashboard");

  useEffect(() => {
    socket.on("newFeed", (data) => {
      setFeeds((prev) => [data, ...prev]);
    });

    setFeeds([
      {
        title: "Mentorship Started",
        description: "Frontend development live session started",
        time: "1 min ago",
      },
      {
        title: "Live Coaching",
        description: "Students joined mentoring room",
        time: "2 min ago",
      },
      {
        title: "Welcome Session",
        description: "Realtime feed working successfully",
        time: "3 min ago",
      },
    ]);

    return () => socket.off("newFeed");
  }, []);

  const filteredFeeds = feeds.filter(
    (feed) =>
      feed.title.toLowerCase().includes(search.toLowerCase()) ||
      feed.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-[#020B2D] text-white overflow-hidden">

      {/* SIDEBAR */}
      <div className="w-[240px] bg-[#030A20] border-r border-[#13204B] flex flex-col justify-between px-4 py-5">

        <div>

          {/* LOGO */}
          <div className="mb-10">
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-bold">
                SyncUp
              </h1>

              <span className="bg-blue-100 text-blue-600 text-[10px] font-semibold px-2 py-1 rounded-full">
                PRO
              </span>
            </div>

            <p className="text-gray-400 text-xs mt-2">
              Modern realtime dashboard
            </p>
          </div>

          {/* MENU */}
          <div className="space-y-2">

            {[
              { key: "dashboard", label: "Dashboard", icon: Activity },
              { key: "live", label: "Live Feed", icon: Radio },
              { key: "analytics", label: "Analytics", icon: BarChart3 },
              { key: "mentorship", label: "Mentorship", icon: Users },
              { key: "notifications", label: "Notifications", icon: Bell },
              { key: "settings", label: "Settings", icon: Settings },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.key}
                  onClick={() => setActiveTab(item.key)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all duration-300 ${
                    activeTab === item.key
                      ? "bg-blue-600"
                      : "hover:bg-[#101938]"
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* STATUS */}
        <div className="bg-[#101938] border border-[#1D2A56] rounded-2xl p-4">

          <p className="text-gray-400 text-xs mb-3">
            Backend Status
          </p>

          <div className="flex items-center gap-2">

            <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>

            <h3 className="text-lg font-semibold">
              Active
            </h3>
          </div>
        </div>
      </div>

      {/* MAIN */}
      <div className="flex-1 overflow-y-auto p-6">

        {/* TOPBAR */}
        <div className="flex justify-end gap-3 mb-8">

          <div className="bg-[#101938] border border-[#1D2A56] px-4 py-2 rounded-xl flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>

            <p className="text-sm font-medium">
              Live Server
            </p>
          </div>

          <button className="w-11 h-11 rounded-xl bg-[#101938] border border-[#1D2A56] flex items-center justify-center hover:bg-[#162348]">
            <Bell size={18} />
          </button>

          <button className="w-11 h-11 rounded-xl bg-[#101938] border border-[#1D2A56] flex items-center justify-center hover:bg-[#162348]">
            <Moon size={18} />
          </button>
        </div>

        {/* HERO */}
        <div className="text-center mb-8">

          <h1 className="text-5xl font-bold mb-2">
            SyncUp Feed
          </h1>

          <p className="text-gray-400 text-base">
            Enterprise realtime dashboard
          </p>
        </div>

        {/* SEARCH */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search realtime events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#101938] border border-[#1D2A56] rounded-2xl px-5 py-3 text-sm outline-none focus:border-blue-500"
          />
        </div>

        {/* STATS */}
        <div className="grid grid-cols-3 gap-4 mb-6">

          <div className="bg-[#101938] border border-[#1D2A56] rounded-2xl p-5 hover:-translate-y-1 transition-all">

            <p className="text-gray-400 text-xs mb-2">
              Total Events
            </p>

            <h2 className="text-4xl font-bold">
              {feeds.length}
            </h2>
          </div>

          <div className="bg-[#101938] border border-[#1D2A56] rounded-2xl p-5 hover:-translate-y-1 transition-all">

            <p className="text-gray-400 text-xs mb-2">
              Status
            </p>

            <h2 className="text-4xl font-bold text-green-400">
              Active
            </h2>
          </div>

          <div className="bg-[#101938] border border-[#1D2A56] rounded-2xl p-5 hover:-translate-y-1 transition-all">

            <p className="text-gray-400 text-xs mb-2">
              Engine
            </p>

            <h2 className="text-3xl font-bold text-blue-400">
              Socket.IO
            </h2>
          </div>
        </div>

        {/* CONTENT */}
        <div className="bg-[#101938] border border-[#1D2A56] rounded-2xl p-5">

          {(activeTab === "dashboard" || activeTab === "live") && (
            <>
              <h2 className="text-2xl font-bold mb-5">
                Live Activity
              </h2>

              <div className="space-y-4">

                {filteredFeeds.map((feed, index) => (
                  <div
                    key={index}
                    className="bg-[#162348] rounded-2xl p-5 border border-[#223566] hover:-translate-y-1 transition-all"
                  >
                    <div className="flex justify-between">

                      <div>

                        <div className="flex items-center gap-3 mb-2">

                          <h3 className="text-xl font-semibold">
                            {feed.title}
                          </h3>

                          <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded-full text-[10px]">
                            LIVE
                          </span>
                        </div>

                        <p className="text-gray-400 text-sm mb-3">
                          {feed.description}
                        </p>

                        <p className="text-gray-500 text-xs">
                          {feed.time}
                        </p>
                      </div>

                      <div className="w-12 h-12 rounded-full bg-blue-400/80"></div>
                    </div>

                    <div className="flex gap-2 mt-4">

                      <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs">
                        Active
                      </span>

                      <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-xs">
                        Realtime
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === "analytics" && (
            <>
              <h2 className="text-2xl font-bold mb-5">
                Analytics Overview
              </h2>

              <div className="grid grid-cols-3 gap-4">

                <div className="bg-[#162348] p-5 rounded-2xl">
                  <p className="text-gray-400 text-xs mb-2">
                    Active Users
                  </p>

                  <h3 className="text-4xl font-bold text-blue-400">
                    248
                  </h3>
                </div>

                <div className="bg-[#162348] p-5 rounded-2xl">
                  <p className="text-gray-400 text-xs mb-2">
                    Live Sessions
                  </p>

                  <h3 className="text-4xl font-bold text-green-400">
                    12
                  </h3>
                </div>

                <div className="bg-[#162348] p-5 rounded-2xl">
                  <p className="text-gray-400 text-xs mb-2">
                    Messages
                  </p>

                  <h3 className="text-4xl font-bold text-purple-400">
                    1.2K
                  </h3>
                </div>
              </div>
            </>
          )}

          {activeTab === "mentorship" && (
            <>
              <h2 className="text-2xl font-bold mb-5">
                Mentorship Rooms
              </h2>

              <div className="space-y-3">

                {[
                  "Frontend Bootcamp",
                  "React Mentoring",
                  "MERN Interview Prep",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="bg-[#162348] rounded-xl p-4"
                  >
                    <p className="text-sm">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === "notifications" && (
            <>
              <h2 className="text-2xl font-bold mb-5">
                Notifications
              </h2>

              <div className="space-y-3">

                <div className="bg-yellow-500/10 text-yellow-300 p-4 rounded-xl text-sm">
                  New mentoring session started
                </div>

                <div className="bg-blue-500/10 text-blue-300 p-4 rounded-xl text-sm">
                  Backend connected successfully
                </div>
              </div>
            </>
          )}

          {activeTab === "settings" && (
            <>
              <h2 className="text-2xl font-bold mb-5">
                Settings
              </h2>

              <div className="space-y-4">

                {[
                  "Dark Mode",
                  "Notifications",
                  "Realtime Sync",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="bg-[#162348] rounded-xl p-4 flex justify-between items-center"
                  >
                    <p className="text-sm">
                      {item}
                    </p>

                    <button className="bg-green-500 hover:bg-green-600 px-4 py-1 rounded-lg text-xs font-semibold">
                      Enabled
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* FOOTER */}
        <div className="text-center text-gray-500 text-xs mt-6">
          Built with React, Node.js, MongoDB & Socket.IO
        </div>
      </div>
    </div>
  );
}

export default App;