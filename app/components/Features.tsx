export default function Features() {
    return (

<section className="px-6 md:px-10 mt-32">

  <h2 className="text-3xl font-bold text-center">
    ویژگی‌های اصلی
  </h2>

  <p className="text-gray-400 text-center mt-2">
    همه چیز برای یک تجربه قرآنی متفاوت
  </p>

  <div className="grid md:grid-cols-4 gap-6 mt-12">

    {[
      ["چت هوشمند قرآنی", "پاسخ به سوالات دینی", "/img/chat.png"],
      ["ماموریت روزانه", "یادگیری مستمر", "/img/quran1.png"],
      ["بازی‌سازی", "تجربه تعاملی", "/img/mam.png"],
      ["سیستم نشان‌ها", "پیشرفت انگیزشی", "/img/manavi.png"],
    ].map((item, i) => (
      
      <div
        key={i}
        className="
          group relative
          bg-white/5 border border-white/10
          p-6 rounded-2xl text-center
          backdrop-blur-xl
          transition-all duration-300
          hover:scale-105 hover:bg-white/10
          hover:border-white/20
          hover:shadow-xl
        "
      >

        {/* glow effect */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition bg-gradient-to-r from-purple-500/10 to-blue-500/10"></div>

        {/* IMAGE */}
        <div className="relative flex justify-center mb-5">
          <img
            src={item[2]}
            alt={item[0]}
            className="
              w-20 h-20
              object-contain
              drop-shadow-lg
              transition-transform duration-300
              group-hover:scale-110
            "
          />
        </div>

        {/* TITLE */}
        <h3 className="font-semibold text-white text-lg relative">
          {item[0]}
        </h3>

        {/* DESCRIPTION */}
        <p className="text-gray-400 text-sm mt-2 relative">
          {item[1]}
        </p>

      </div>

    ))}

  </div>
</section>)}