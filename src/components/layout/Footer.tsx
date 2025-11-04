"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FaYoutube, FaLinkedinIn, FaSnapchatGhost, FaTiktok, FaInstagram, FaFacebookF, FaWhatsapp, FaGooglePlay } from "react-icons/fa"
import { BsApple } from "react-icons/bs";

export default function Footer() {
    return (
        <footer className="bg-[#0a0b0f] text-white px-6 sm:px-12 pt-10 pb-6">
            {/* Main Footer Content */}
            <div className="flex flex-col lg:flex-row justify-between gap-10">
                {/* Chat Box */}
                <div className="lg:w-[280px] bg-[#111217] rounded-2xl p-4 flex flex-col items-center justify-center text-center gap-2">
                    <div className="flex items-center justify-center gap-2">
                        <Image
                            src="/images/layout-images/footer-chat.png"
                            alt="Chat support"
                            width={184}
                            height={60}
                            className="rounded-full border border-gray-700"
                        />
                    </div>
                    <p className="text-gray-300 text-sm mt-1">هل لديك سؤال؟</p>
                    <p className="text-gray-400 text-xs">تحتاج مساعدة أو استفسار؟</p>
                    <Button
                        className="mt-2 bg-[#1c1c1f] hover:bg-[#232327] text-white text-sm flex items-center gap-2"
                    >
                        <FaWhatsapp className="text-green-400" />
                        تواصل معنا
                    </Button>
                </div>

                {/* Middle Column */}
                <div className="flex flex-col gap-4 lg:w-1/3">
                    <h3 className="font-semibold text-gray-300 text-right">روابط هامة</h3>
                    <ul className="flex flex-col gap-2 text-sm text-gray-400 text-right">
                        <li><Link href="#">تدرب بلا حدود</Link></li>
                        <li><Link href="#">الدورات التدريبية</Link></li>
                        <li><Link href="#">الدورات المجانية</Link></li>
                        <li><Link href="#">المدربين</Link></li>
                        <li><Link href="#">المدونة</Link></li>
                    </ul>
                </div>

                {/* Left Column */}
                <div className="flex flex-col gap-4 lg:w-1/3">
                    <h3 className="font-semibold text-gray-300 text-right">عن تدرب</h3>
                    <ul className="flex flex-col gap-2 text-sm text-gray-400 text-right">
                        <li><Link href="#">انضم كمدرب</Link></li>
                        <li><Link href="#">الشروط والأحكام</Link></li>
                        <li><Link href="#">الشروط والأحكام للمدرب</Link></li>
                        <li><Link href="#">سياسات الخصوصية</Link></li>
                        <li><Link href="#">سياسة ملفات تعريف الارتباط</Link></li>
                    </ul>
                </div>

                {/* Right Column */}
                <div className="flex flex-col gap-4 lg:w-1/3">
                    <h2 className="text-2xl font-bold text-red-600 text-right">tadarab</h2>
                    <p className="text-gray-400 text-sm leading-relaxed text-right">
                        منصة تدرب التعليمية للدورات الأون لاين في الوطن العربي
                    </p>

                    <div className="mt-3">
                        <p className="text-sm text-gray-300 mb-2 text-right">وسائل الدفع عبر تدرب</p>
                        <div className="flex items-center gap-3 flex-wrap">
                            <Image src="/images/layout-images/footer-visa.png" alt="visa" width={100} height={30} className="w-full h-5"/>
                        </div>
                    </div>

                    <div className="mt-5">
                        <p className="text-sm text-gray-300 mb-2 text-right">قريباً تطبيق تدرب </p>
                        <div className="flex items-center gap-3 justify-end">
                            <FaGooglePlay className="text-gray-400" />
                            <BsApple className="text-gray-400" />
                        <p className="text-sm text-gray-300 mb-2 ">على الآيفون والأندرويد </p>
                        </div>
                    </div>
                </div>

            </div>

            {/* Divider */}
            <div className="border-t border-gray-800 my-8" />

            {/* Socials and Copyright */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-5 text-gray-400 text-xl">
                    <FaYoutube className="hover:text-red-500 cursor-pointer" />
                    <FaLinkedinIn className="hover:text-blue-500 cursor-pointer" />
                    <FaSnapchatGhost className="hover:text-yellow-400 cursor-pointer" />
                    <FaTiktok className="hover:text-white cursor-pointer" />
                    <FaInstagram className="hover:text-pink-500 cursor-pointer" />
                    <FaFacebookF className="hover:text-blue-500 cursor-pointer" />
                </div>
                <p className="text-gray-500 text-xs text-center sm:text-right">
                    جميع الحقوق محفوظة © 2024 منصة تدرب.
                </p>
            </div>
        </footer>
    )
}
