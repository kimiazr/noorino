"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative  px-10 pt-20 flex flex-col lg:flex-row justify-between items-center gap-10 max-w-7xl mx-auto min-h-[90vh]">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{
          backgroundImage: "url('/img/quran-bg.png')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/5" />

      {/* Glow */}
      <div className="absolute w-[600px] h-[600px] bg-purple-600/20 blur-[150px] rounded-full top-0 left-1/2 -translate-x-1/2" />

      {/* LEFT SIDE */}
      <div className="max-w-xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 10, y: 0 }}
        >
          <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-md text-sm border border-white/10">
            دستیار هوشمند قرآنی دانشجویان ✨
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-6xl font-bold mt-6 leading-tight text-white"
        >
       هر آیه، نوری برای زندگی<br />

       </motion.h1>

        <p className="text-gray-300 mt-6 leading-relaxed text-lg">
        <span className=" bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] bg-clip-text text-transparent">نوری نو </span>
همراه همیشگی تو برای فهم بهتر قرآن، پاسخ به سوالات دینی، و رشد روزانه بر اساس آموزه‌های قرآنی.        </p>

        <div className="flex gap-4 mt-8">
          <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-black font-semibold hover:scale-105 transition">
            شروع رایگان
          </button>

          <button className="px-6 py-3 rounded-xl border border-white/20 bg-white/5 backdrop-blur-md hover:bg-white/10 transition">
            مشاهده دمو
          </button>
        </div>

 <div className="flex items-center gap-3 mt-6 text-sm text-gray-400">
  <div className="flex -space-x-2">
    <img
      src="/img/hijab.jpg"
      className="w-8 h-8 rounded-full border border-black object-cover"
      alt=""
    />
    <img
      src="/img/hijab1.jpg"
      className="w-8 h-8 rounded-full border border-black object-cover"
      alt=""
    />
    <img
      src="/img/boy1.jpeg"
      className="w-8 h-8 rounded-full border border-black object-cover"
      alt=""
    />
        <img
      src="/img/boy.jpeg"
      className="w-8 h-8 rounded-full border border-black object-cover"
      alt=""
    />
  </div>

  <span>+1000 دانشجو فعال</span>
</div></div>


      {/* RIGHT SIDE DASHBOARD */}
      <div className="relative z-10">

  <div className="w-[380px] bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl shadow-2xl">

    <h3 className="text-lg font-semibold text-white">
      سلام 👋
    </h3>

    <p className="text-gray-400 text-sm mt-1">
     خوش آمدی به نوری نو 
    </p>

    {/* STATS */}
    <div className="grid grid-cols-3 gap-3 mt-6">

      <div className="bg-green-500/20 p-3 rounded-xl text-center border border-green-500/20">

        <div className="flex items-center justify-center gap-1 text-green-400">
          <img src="/img/day.png" className="w-10 h-10" />
          <p className="text-lg font-bold">21</p>
        </div>

        <p className="text-xs text-gray-400">روز</p>
      </div>

      <div className="bg-purple-500/20 p-3 rounded-xl text-center border border-purple-500/20">

        <div className="flex items-center justify-center gap-1 text-purple-400">
          <img src="/img/goal.png" className="w-10 h-10" />
          <p className="text-lg font-bold">1240</p>
        </div>

        <p className="text-xs text-gray-400">امتیاز</p>
      </div>

      <div className="bg-blue-500/20 p-3 rounded-xl text-center border border-blue-500/20">

        <div className="flex items-center justify-center gap-1 text-blue-400">
          <img src="/img/level.png" className="w-10 h-10" />
          <p className="text-lg font-bold">14</p>
        </div>

        <p className="text-xs text-gray-400">سطح</p>
      </div>

    </div>

    {/* MISSIONS */}
    <div className="mt-6">

      <p className="text-sm mb-3 text-gray-300">
        ماموریت‌های امروز
      </p>

      <div className="space-y-2 text-sm">

        <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg">

          <div className="flex items-center gap-2">
            <img src="/img/quran.png" className="w-8 h-8" />
            <span>خواندن یک آیه</span>
          </div>

          <span className="text-green-400 font-medium">50 امتیاز</span>
        </div>

        <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg">

          <div className="flex items-center gap-2">
            <img src="/img/hefz.png" className="w-7 h-7" />
            <span>حفظ یک آیه</span>
          </div>

          <span className="text-purple-400 font-medium">100 امتیاز</span>
        </div>

        <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg">

          <div className="flex items-center gap-2">
            <img src="/img/answer.png" className="w-7 h-7" />
            <span>پاسخ به سوال</span>
          </div>

          <span className="text-blue-400 font-medium">75 امتیاز</span>
        </div>

      </div>

    </div>

  </div>
</div>

    </section>
  );
}