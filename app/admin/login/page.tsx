"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function AdminLogin() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (username === "admin" && password === "admin123") {
      localStorage.setItem("admin", "true")
      router.push("/admin")
    } else {
      alert("نام کاربری یا رمز عبور اشتباه است")
    }
  }

  return (
    <div className="min-h-screen bg-darkBlue text-white flex items-center justify-center">
      <div className="bg-[#0a192f] border border-[#27272a] rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">ورود به پنل مدیریت</h2>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block mb-2 text-sm">نام کاربری</label>
            <input
              type="text"
              placeholder="admin"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-[#020c1b] border border-[#27272a] rounded-md p-3 focus:outline-none focus:border-[#8a2be2]"
              required
            />
          </div>
          
          <div>
            <label className="block mb-2 text-sm">رمز عبور</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#020c1b] border border-[#27272a] rounded-md p-3 focus:outline-none focus:border-[#8a2be2]"
              required
            />
          </div>
          
          <button 
            type="submit" 
            className="w-full bg-[#8a2be2] hover:bg-[#7a1bd2] text-white py-3 px-6 rounded-md font-medium transition-colors"
          >
            ورود به پنل مدیریت
          </button>
        </form>

        <div className="mt-6 p-4 bg-[#020c1b] rounded-md border border-[#27272a]">
          <p className="text-sm text-[#a1a1aa] text-center">
          </p>
          <p className="text-sm text-center mt-2">
            <strong>نام کاربری:</strong> admin<br/>
            <strong>رمز عبور:</strong> admin123
          </p>
        </div>
      </div>
    </div>
  )
}