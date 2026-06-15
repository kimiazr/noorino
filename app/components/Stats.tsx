export default function Stats() {
  return (
    <section className="px-6 md:px-10 mt-32 max-w-7xl mx-auto min-h-[10vh]">

      <div className="grid md:grid-cols-3 gap-6 text-center">

        {/* CARD 1 */}
        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-xl">
          
          <div className="flex justify-center mb-4">
            <img
              src="/img/dan.png"
              alt="students"
              className="w-14 h-14 object-contain"
            />
          </div>

          <h3 className="text-3xl text-purple-400 font-bold">1000+</h3>
          <p className="text-gray-400">دانشجوی فعال</p>
        </div>

        {/* CARD 2 */}
        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-xl">

          <div className="flex justify-center mb-4">
            <img
              src="/img/ma.png"
              alt="questions"
              className="w-14 h-14 object-contain"
            />
          </div>

          <h3 className="text-3xl text-blue-400 font-bold">5000+</h3>
          <p className="text-gray-400">پرسش و پاسخ</p>
        </div>

        {/* CARD 3 */}
        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-xl">

          <div className="flex justify-center mb-4">
            <img
              src="/img/maa.png"
              alt="missions"
              className="w-14 h-14 object-contain"
            />
          </div>

          <h3 className="text-3xl text-green-400 font-bold">100+</h3>
          <p className="text-gray-400">ماموریت متنوع</p>
        </div>

      </div>

    </section>
  );
}