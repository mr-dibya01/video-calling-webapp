import React from "react";
import { Play } from "lucide-react";
import { assets } from "../assets/frontend_assets/assets.js"

const HeroSection = () => {
  return (
    <div className="min-h-screen bg-[#07111d] overflow-hidden"  style={{
    backgroundImage: `url(${assets.Logo})`,
  }}>
      {/* Navbar */}
      {/* <h1 className="text-red-800">kfgyasjfgjiasyg</h1> */}
      <nav className="bg-gradient-to-r from-purple-700 to-blue-600 px-8 py-4 flex items-center justify-between" >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
            <span className="text-purple-700 font-bold text-xl">✦</span>
          </div>
          <h1 className="text-white text-3xl font-bold">Connectly</h1>
        </div>

        <div className="flex items-center gap-8 text-red-500">
          <a href="#">Join as guest</a>
          <a href="#">Register</a>
          <a href="#">Login</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative px-12 py-20">
        {/* Background */}
        <div className="absolute inset-0 opacity-30">
          <div
            className="w-full h-full"
            style={{
              background:
                "linear-gradient(120deg,#000 20%,#111827 40%,#000 60%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between">
          {/* Left */}
          <div className="max-w-xl text-white">
            <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-8">
              ✨ Built for remote teams, creators & modern collaboration
            </div>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Meet, Share & Collaborate Like You're In The Same Room
            </h1>

            <p className="text-gray-300 text-xl mb-10">
              From team meetings to online classes and client calls —
              experience seamless HD video communication designed for speed,
              clarity, and productivity.
            </p>

            <div className="flex gap-5">
              <button className="bg-red-500 hover:bg-red-600 transition px-8 py-4 rounded-xl font-semibold text-lg">
                Get Started Free
              </button>

              <button className="bg-lime-500 hover:bg-lime-600 transition px-8 py-4 rounded-xl font-semibold text-black flex items-center gap-2 text-lg">
                <Play size={20} />
                Join Meeting
              </button>
            </div>
          </div>

          {/* Right */}
          <div className="relative mt-20 lg:mt-0">
            {/* Phone 1 */}
            <div className="relative z-20 rotate-[-10deg]">
              <div className="w-[300px] h-[600px] bg-black rounded-[50px] border-4 border-gray-700 overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330"
                  alt=""
                  className="w-full h-full object-cover"
                />

                {/* Floating User */}
                <div className="absolute top-10 right-5 bg-black/70 p-2 rounded-2xl flex items-center gap-2">
                  <img
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
                    alt=""
                    className="w-12 h-12 rounded-full"
                  />
                </div>

                {/* Bottom Controls */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
                  {["🎤", "📹", "💬", "📞"].map((item, index) => (
                    <div
                      key={index}
                      className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-white"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Phone 2 */}
            <div className="absolute top-24 right-[-120px] rotate-[10deg]">
              <div className="w-[220px] h-[450px] bg-black rounded-[45px] border-4 border-gray-700 overflow-hidden shadow-2xl">
                <div className="w-full h-full bg-gradient-to-b from-purple-900 via-black to-black flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-24 h-24 rounded-full border-4 border-purple-500 mx-auto animate-pulse overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <h3 className="mt-5 text-xl font-semibold">
                      Liam Carter
                    </h3>

                    <p className="text-gray-400">Incoming call...</p>

                    <div className="flex justify-center gap-8 mt-10">
                      <button className="w-14 h-14 bg-red-500 rounded-full">
                        📞
                      </button>
                      <button className="w-14 h-14 bg-green-500 rounded-full">
                        📞
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Glow Effect */}
            <div className="absolute w-[400px] h-[400px] bg-purple-600/20 blur-[150px] rounded-full top-20 left-10"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;