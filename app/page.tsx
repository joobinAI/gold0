import Link from 'next/link';
import { ArrowLeft, ChevronDown } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans selection:bg-gold-100 selection:text-gold-600">

      {/* Decorative Background Mesh */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-gold-400/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-gold-100/40 rounded-full blur-[80px]" />
      </div>

      <nav className="container mx-auto px-6 py-6 flex justify-between items-center relative z-50">
        <div className="text-2xl font-bold tracking-tighter flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-gold-400 via-gold-500 to-gold-600 shadow-lg shadow-gold-500/30 flex items-center justify-center text-white">
            <span className="font-serif italic text-xl">W</span>
          </div>
          <span className="text-gray-900 font-extrabold tracking-tight">WALL<span className="text-gold-600">GOLD</span></span>
        </div>

        <div className="hidden md:flex items-center gap-1 bg-gray-50/80 backdrop-blur-md px-2 py-1.5 rounded-full border border-gray-100 shadow-sm">
          {['خانه', 'قیمت لحظه‌ای', 'خدمات', 'درباره ما'].map((item) => (
            <Link key={item} href="#" className="px-5 py-2 rounded-full text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-white hover:shadow-sm transition-all">
              {item}
            </Link>
          ))}
        </div>

        <div className="flex gap-4">
          <Link href="/app" className="hidden sm:flex px-6 py-2.5 rounded-full text-gray-600 font-medium hover:bg-gray-50 transition-all items-center">
            ورود
          </Link>
          <Link href="/app" className="px-7 py-3 rounded-full bg-gray-900 text-white font-bold hover:shadow-xl hover:shadow-gray-900/20 transition-all transform hover:-translate-y-0.5 flex items-center gap-2">
            ثبت نام
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="container mx-auto px-6 pt-16 md:pt-24 pb-32 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-50 border border-gold-100 text-gold-700 text-sm font-medium mb-8 animate-fade-in">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-500"></span>
          </span>
          طلای آب شده، مطمئن و آنلاین
        </div>

        <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-[1.1] text-gray-900 drop-shadow-sm animate-slide-up">
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-gold-500 to-gold-700">طلای ناب</span> <br />
          در دستان شما
        </h1>

        <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
          پلتفرم معاملاتی هوشمند برای خرید و فروش طلای آب شده.
          <br />
          <span className="font-semibold text-gray-800">سریع، قانونی و با کمترین کارمزد.</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <Link href="/app" className="w-full sm:w-auto min-w-[200px] px-8 py-4 rounded-2xl bg-gradient-to-r from-gold-400 to-gold-600 text-white text-lg font-bold hover:shadow-lg hover:shadow-gold-500/30 transition-all flex items-center justify-center gap-2">
            شروع سرمایه‌گذاری
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <button className="w-full sm:w-auto min-w-[200px] px-8 py-4 rounded-2xl bg-white border border-gray-200 text-gray-700 text-lg font-bold hover:border-gold-300 hover:text-gold-600 hover:shadow-lg transition-all">
            دانلود اپلیکیشن
          </button>
        </div>

        {/* Floating Abstract Element representing Gold */}
        <div className="relative mx-auto max-w-4xl mt-12 animate-float">
          <div className="glass-card rounded-[2.5rem] p-4 md:p-8 relative overflow-hidden">

            {/* Mock UI for Landing Preview */}
            <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
              <div className="w-full md:w-1/2 text-right p-4">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">نمودار زنده اونس طلا</h3>
                <p className="text-gray-500">تحلیل تکنیکال و فاندامنتال بازار</p>

                <div className="mt-6 flex gap-4">
                  <div className="text-center">
                    <div className="text-sm text-gray-400">قیمت خرید</div>
                    <div className="text-xl font-bold text-emerald-600">14,250,000</div>
                  </div>
                  <div className="w-px bg-gray-200"></div>
                  <div className="text-center">
                    <div className="text-sm text-gray-400">قیمت فروش</div>
                    <div className="text-xl font-bold text-rose-600">14,150,000</div>
                  </div>
                </div>
              </div>

              <div className="w-full md:w-1/2 bg-white rounded-3xl shadow-inner p-6 min-h-[200px] flex items-center justify-center border border-gray-100 relative overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(242,242,242,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(242,242,242,0.5)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                <div className="relative z-10 text-gold-500 font-mono text-lg tracking-widest">CHART VISUALIZATION</div>
              </div>
            </div>

          </div>

          {/* Shine Effect */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-br from-white to-transparent opacity-20 rotate-45 pointer-events-none"></div>
        </div>

        <div className="mt-32 flex justify-center animate-bounce text-gray-300">
          <ChevronDown size={32} />
        </div>
      </main>
    </div>
  );
}
