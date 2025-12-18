"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Repeat, User } from "lucide-react";
import clsx from "clsx";

export default function BottomNavigation() {
    const pathname = usePathname();

    const navItems = [
        { label: "پروفایل", href: "/app/profile", icon: User },
        { label: "تبدیل", href: "/app/exchange", icon: Repeat, isCenter: true },
        { label: "خانه", href: "/app", icon: Home },
    ];

    return (
        <div className="absolute bottom-0 w-full h-[80px] bg-white border-t border-gray-100 px-6 flex justify-between items-center pb-2 z-40 shadow-[0_-5px_20px_rgba(0,0,0,0.03)]">
            {navItems.map((item) => {
                const isActive = pathname === item.href;

                if (item.isCenter) {
                    return (
                        <div key={item.href} className="relative -top-6">
                            <Link
                                href={item.href}
                                className={clsx(
                                    "w-16 h-16 rounded-full bg-gradient-to-tr from-gold-400 to-gold-600 flex items-center justify-center text-white shadow-lg shadow-gold-500/40 border-4 border-white transition-transform active:scale-95",
                                    isActive && "ring-2 ring-gold-200"
                                )}
                            >
                                <item.icon size={28} />
                            </Link>
                        </div>
                    );
                }

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={clsx(
                            "flex flex-col items-center gap-1 transition-colors",
                            isActive ? "text-gold-600" : "text-gray-400 hover:text-gray-600"
                        )}
                    >
                        <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                        <span className="text-[10px] font-bold">{item.label}</span>
                    </Link>
                );
            })}
        </div>
    );
}
