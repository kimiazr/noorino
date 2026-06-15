import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faComment, faGift } from "@fortawesome/free-solid-svg-icons";
import { faInstagram, faTelegram, faTwitter, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
export default function Footer() {
    return (
      <footer className="relative mt-32 px-10 pt-20 pb-10 border-t border-white/10 overflow-hidden max-w-7xl mx-auto">
  
        {/* Glow background */}
        <div className="absolute w-[600px] h-[600px] bg-purple-600/10 blur-[160px] rounded-full -bottom-40 left-1/2 -translate-x-1/2" />
  
        <div className="relative z-10 grid lg:grid-cols-3 gap-12">
  
          {/* LEFT */}
          <div>
            <div className="flex items-center gap-2 text-xl font-bold">
              نورینو            </div>
  
            <p className="text-gray-400 text-sm mt-4 leading-relaxed max-w-sm">
              نورینو  یک دستیار هوشمند قرآنی برای دانشجویان است
              تا تجربه یادگیری قرآن را بهتر، عمیق‌تر و روزانه کند.
            </p>
  
            {/* Social */}
            <div className="flex gap-3 mt-6">
              <div className="w-9 h-9  "><FontAwesomeIcon icon={faInstagram} className="text-green-400 text-xl" /></div> 
              <div className="w-9 h-9  "><FontAwesomeIcon icon={faWhatsapp} className="text-green-400 text-xl" /></div> 
              <div className="w-9 h-9  "><FontAwesomeIcon icon={faTwitter} className="text-green-400 text-xl" /></div> 
              <div className="w-9 h-9 "><FontAwesomeIcon icon={faTelegram} className="text-green-400 text-xl" /></div> 
            </div>
          </div>
  
          {/* MIDDLE */}
          <div className="grid grid-cols-3 gap-8 text-sm text-gray-400">
  
            <div>
              <h4 className="text-white font-semibold mb-4">دسترسی سریع</h4>
              <ul className="space-y-3">
                <li>خانه</li>
                <li>ویژگی‌ها</li>
                <li>امکانات</li>
                <li>تماس با ما</li>
              </ul>
            </div>
  
            <div>
              <h4 className="text-white font-semibold mb-4">منابع</h4>
              <ul className="space-y-3">
                <li>سوالات متداول</li>
                <li>وبلاگ</li>
                <li>قوانین</li>
                <li>راهنما</li>
              </ul>
            </div>
  
            <div>
              <h4 className="text-white font-semibold mb-4">درباره ما</h4>
              <ul className="space-y-3">
                <li>تیم ما</li>
                <li>همکاری</li>
                <li>فرصت‌ها</li>
                <li>پشتیبانی</li>
              </ul>
            </div>
  
          </div>
  
          {/* RIGHT */}
          <div className="flex justify-end">
            <div className="relative w-[240px] h-[240px]">
  
              {/* Glow circle */}
              <div className="absolute inset-0 bg-cyan-400/20 blur-2xl rounded-full" />
  
              {/* Quran icon box */}
              <div className="relative w-full h-full rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center backdrop-blur-xl">
                <div className="text-center">
                  <div className="text-4xl">          <img src="/img/logo.png" className="w-50 h-60" />
</div>
                </div>
              </div>
  
            </div>
          </div>
  
        </div>
  
        {/* BOTTOM BAR */}
        <div className="relative z-10 mt-16 border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
  
          <p>© 2026 Noorino. تمامی حقوق محفوظ است.</p>
  
          <p>ساخته شده با💚 برای تجربه بهتر یادگیری قرآن</p>
  
        </div>
  
      </footer>
    );
  }