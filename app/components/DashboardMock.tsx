export default function DashboardMock() {
    return (
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
  
        <h3 className="mb-4 font-semibold">داشبورد امروز</h3>
  
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white/5 p-3 rounded-xl text-center">
            <div className="text-purple-400 font-bold">21</div>
            <div className="text-xs text-white/50">روز</div>
          </div>
  
          <div className="bg-white/5 p-3 rounded-xl text-center">
            <div className="text-cyan-400 font-bold">1200</div>
            <div className="text-xs text-white/50">XP</div>
          </div>
  
          <div className="bg-white/5 p-3 rounded-xl text-center">
            <div className="text-green-400 font-bold">14</div>
            <div className="text-xs text-white/50">ماموریت</div>
          </div>
        </div>
  
        <div className="space-y-3">
          <div className="p-3 bg-white/5 rounded-xl">آیه امروز ✓</div>
          <div className="p-3 bg-white/5 rounded-xl">مرور حفظیات</div>
          <div className="p-3 bg-white/5 rounded-xl">تمرین روزانه</div>
        </div>
  
      </div>
    );
  }