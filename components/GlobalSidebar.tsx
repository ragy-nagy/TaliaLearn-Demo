'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Building, Calendar, Database, LogOut, Globe, Users, ListVideo } from 'lucide-react';
import taliaLogo from '@/assets/talia-learn-logo.png';

const dict = {
  ar: {
    home: 'المواد',
    schoolSpace: 'مساحة المدرسة',
    classSpace: 'مساحة الفصل',
    calendar: 'التقويم',
    activityStream: 'مسار الأنشطة',
    questionBank: 'بنك الأسئلة',
    systemLive: 'حالة النظام',
    logout: 'تسجيل الخروج',
  },
  en: {
    home: 'Subjects',
    schoolSpace: 'School Space',
    classSpace: 'Class Space',
    calendar: 'Calendar',
    activityStream: 'Activity Stream',
    questionBank: 'Question Bank',
    systemLive: 'System Live',
    logout: 'Logout',
  }
};

export function GlobalSidebar({ 
  onSpaceSelect, 
  activeSpace, 
  isPinned, 
  setIsPinned,
  language = 'ar',
  onLanguageChange,
  onLogout
}: { 
  onSpaceSelect?: (space: string | null) => void, 
  activeSpace?: string | null, 
  isPinned?: boolean, 
  setIsPinned?: (pinned: boolean) => void,
  language?: 'ar' | 'en',
  onLanguageChange?: (lang: 'ar' | 'en') => void,
  onLogout?: () => void
}) {
  const pathname = usePathname();
  const [internalLang, setInternalLang] = useState<'ar' | 'en'>('ar');
  const [logoError, setLogoError] = useState(false);
  const currentLang = onLanguageChange ? language : internalLang;

  const handleLanguageToggle = () => {
    const newLang = currentLang === 'ar' ? 'en' : 'ar';
    if (onLanguageChange) {
      onLanguageChange(newLang);
    } else {
      setInternalLang(newLang);
    }
  };
  
  useEffect(() => {
    if (setIsPinned) {
      setIsPinned(true);
    }
  }, [setIsPinned]);

  const t = dict[currentLang];
  const isRtl = currentLang === 'ar';

  return (
    <aside 
      className={`w-64 shrink-0 bg-white border-gray-200 flex flex-col py-6 px-4 z-40 transition-all duration-300 ease-in-out ${isRtl ? 'border-l' : 'border-r'}`}
    >
      {/* Top Area: Logo */}
      <div className="w-24 h-24 mx-auto mb-8 shrink-0 flex items-center justify-center rounded-xl overflow-hidden">
        {!logoError ? (
          <img 
            src={typeof taliaLogo === 'string' ? taliaLogo : taliaLogo.src} 
            alt="Talia Learn Logo" 
            className="w-full h-auto object-contain"
            onError={() => setLogoError(true)}
          />
        ) : (
          <div className="flex flex-col items-center gap-1">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">T</span>
            </div>
            <span className="text-xs font-black text-orange-600 tracking-tight" style={{ fontFamily: "'Cairo', sans-serif" }}>Talia Learn</span>
          </div>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 flex flex-col gap-2 w-full overflow-y-auto">
        <NavItem 
          icon={<Home size={20} />} 
          label={t.home} 
          href="/" 
          active={pathname === '/' && activeSpace === null}
          onClick={() => onSpaceSelect?.(null)} 
        />
        <NavItem 
          icon={<Building size={20} />} 
          label={t.schoolSpace} 
          href="#" 
          active={activeSpace === 'school'}
          onClick={() => onSpaceSelect?.('school')} 
        />
        <NavItem 
          icon={<Users size={20} />} 
          label={t.classSpace} 
          href="#" 
          active={activeSpace === 'class'}
          onClick={() => onSpaceSelect?.('class')} 
        />
        <NavItem 
          icon={<Calendar size={20} />} 
          label={t.calendar} 
          href="/calendar" 
          active={pathname === '/calendar'} 
        />
        <NavItem 
          icon={<ListVideo size={20} />} 
          label={t.activityStream} 
          href="/activity-stream" 
          active={pathname === '/activity-stream'} 
        />
        <NavItem 
          icon={<Database size={20} />} 
          label={t.questionBank} 
          href="/question-bank" 
          active={pathname === '/question-bank'} 
        />
      </nav>

      {/* Bottom Area (Footer Widgets) */}
      <div className="mt-auto flex flex-col gap-2 w-full pt-4 border-t border-gray-200 shrink-0">
        <div className="flex items-center gap-3 px-3 py-3 text-sm font-medium text-gray-600">
          <div className="relative flex h-3 w-3 items-center justify-center">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </div>
          {t.systemLive}
        </div>
        <button onClick={onLogout} className="flex items-center gap-3 px-3 py-3 rounded-lg text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors w-full text-start cursor-pointer outline-none">
          <div className="shrink-0 text-gray-400">
            <LogOut size={20} />
          </div>
          <span className="font-medium text-sm">{t.logout}</span>
        </button>
      </div>
    </aside>
  );
}

function NavItem({ icon, label, href, active, onClick }: { icon: React.ReactNode, label: string, href: string, active?: boolean, onClick?: () => void }) {
  return (
    <Link 
      href={href}
      onClick={onClick}
      className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors
        ${active 
          ? 'bg-orange-50 text-orange-700' 
          : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
        }`}
    >
      <div className={`shrink-0 ${active ? 'text-orange-500' : 'text-gray-400'}`}>
        {icon}
      </div>
      <span className="font-medium text-sm">{label}</span>
    </Link>
  );
}
