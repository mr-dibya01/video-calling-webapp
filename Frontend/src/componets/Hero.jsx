import React, { useState } from 'react'

function Hero() {
  const [email, setEmail] = useState('')

  const handleGetStarted = () => {
    // Navigate to signup or start meeting
    console.log('Get Started clicked')
  }

  const handleJoinMeeting = () => {
    // Navigate to join meeting
    console.log('Join Meeting clicked')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b ">
      {/* Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center py-12 lg:py-24">
          
          {/* Left Side - Text Content */}
          <div className="flex flex-col justify-center space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-gray-800 rounded-full px-4 py-2 w-fit">
              <span className="text-yellow-400">✨</span>
              <span className="text-sm text-gray-300">Built for remote teams, creators & modern collaboration</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Meet, Share & Collaborate Like You're In The Same Room
            </h1>

            {/* Description */}
            <p className="text-lg text-gray-400 max-w-md">
              From team meetings to online classes and client calls — experience seamless HD video communication designed for speed, clarity, and productivity.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={handleGetStarted}
                className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-200"
              >
                Get Started Free
              </button>
              <button
                onClick={handleJoinMeeting}
                className="bg-green-500 hover:bg-green-600 text-black font-semibold py-3 px-8 rounded-lg flex items-center justify-center gap-2 transition duration-200"
              >
                <span>▶</span> Join Meeting
              </button>
            </div>

            {/* Email Input */}
            <div className="pt-6 max-w-md">
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:border-green-500 placeholder-gray-500"
                />
                <button className="bg-green-500 hover:bg-green-600 text-black font-semibold px-6 py-3 rounded-lg transition duration-200">
                  Join
                </button>
              </div>
            </div>
          </div>

          {/* Right Side - Images */}
          <div className="flex justify-center items-center relative">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Phone Image 1 */}
              <div className="flex justify-center">
                <img
                  src=""
                  alt="Emma Johnson - Video Call"
                  className="w-full max-w-xs h-auto object-cover rounded-3xl shadow-2xl"
                />
              </div>

              {/* Phone Image 2 */}
              <div className="flex justify-center">
                <img
                  src=""
                  alt="Liam Carter - Incoming Call"
                  className="w-full max-w-xs h-auto object-cover rounded-3xl shadow-2xl"
                />
              </div>
            </div>
          </div>

        </div>
        
      </div>
      <div className="flex flex-col justify-center space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-gray-800 rounded-full px-4 py-2 w-fit">
              <span className="text-yellow-400">✨</span>
              <span className="text-sm text-gray-300">Built for remote teams, creators & modern collaboration</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Meet, Share & Collaborate Like You're In The Same Room
            </h1>

            {/* Description */}
            <p className="text-lg text-gray-400 max-w-md">
              From team meetings to online classes and client calls — experience seamless HD video communication designed for speed, clarity, and productivity.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={handleGetStarted}
                className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-200"
              >
                Get Started Free
              </button>
              <button
                onClick={handleJoinMeeting}
                className="bg-green-500 hover:bg-green-600 text-black font-semibold py-3 px-8 rounded-lg flex items-center justify-center gap-2 transition duration-200"
              >
                <span>▶</span> Join Meeting
              </button>
            </div>

            {/* Email Input */}
            <div className="pt-6 max-w-md">
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:border-green-500 placeholder-gray-500"
                />
                <button className="bg-green-500 hover:bg-green-600 text-black font-semibold px-6 py-3 rounded-lg transition duration-200">
                  Join
                </button>
              </div>
            </div>
          </div>
    </div>
  )
}

export default Hero
