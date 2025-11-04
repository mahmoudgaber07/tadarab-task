"use client"

import Link from "next/link"
import { useState } from "react"
import { FiShoppingCart, FiSearch, FiMenu, FiX } from "react-icons/fi"
import { StarIcon, MenuIcon } from "../../../public/icons/Icons"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu"
import { IoIosArrowDown, IoMdClose } from "react-icons/io";
import { FaChevronLeft } from "react-icons/fa"

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <nav className="w-full bg-[#0a0b0f] text-white px-4 lg:px-8 py-3 flex items-center justify-between lg:justify-center lg:gap-10">
            {/* Left Section */}
            <div className="flex items-center gap-4">
                <FiShoppingCart className="text-xl cursor-pointer" />
                <FiSearch className="text-xl cursor-pointer sm:hidden" />
            </div>

            {/* Center Logo */}
            <Link href="/" className="lg:hidden block text-red-600 text-2xl font-semibold">
                tadarab
            </Link>

            {/* Mobile Menu Icon */}
            <button
                className="text-2xl lg:hidden"
                onClick={() => setMenuOpen(!menuOpen)}
            >
                {menuOpen ? <FiX /> : <MenuIcon />}
            </button>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-4">
                <Link href="#" className="text-white hover:text-gray-300">
                    تسجيل الدخول
                </Link>
                <Button asChild className="bg-[#302e73] text-white hover:bg-[#3c3a85]">
                    <Link href="#" className="text-white hover:text-gray-300">
                        تدرب بلا حدود
                        <StarIcon />
                    </Link>
                </Button>
                <Link href="#" className="text-white hover:text-gray-300">
                    تدريب للأعمال
                </Link>
                <Link href="#" className="text-white hover:text-gray-300">
                    أنضم كمدرب
                </Link>

                {/* Search bar */}
                <div className="relative w-64 xl:w-[592px]">
                    <Input
                        placeholder="ماذا تريد ان تتعلم اليوم؟"
                        className="bg-[#1a1b20] text-white border-none placeholder-gray-400 pr-10"
                    />
                    <FiSearch className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400" />
                </div>

                {/* Dropdown menu */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="text-white">
                            استكشف الأقسام
                            <IoIosArrowDown className="text-white" />
                        </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent
                        align="start"
                        className="bg-[#1a1b20] text-white border border-gray-700 min-w-[200px]"
                    >
                        {/* Development Section */}
                        <DropdownMenuSub>
                            <DropdownMenuSubTrigger className="hover:bg-gray-800">
                                قسم التطوير
                            </DropdownMenuSubTrigger>
                            <DropdownMenuSubContent
                                className="bg-[#1a1b20] text-white border border-gray-700 min-w-[180px]"
                            >
                                <DropdownMenuItem className="hover:bg-gray-800">
                                    تطوير الويب
                                </DropdownMenuItem>
                                <DropdownMenuItem className="hover:bg-gray-800">
                                    تطوير تطبيقات الموبايل
                                </DropdownMenuItem>
                                <DropdownMenuItem className="hover:bg-gray-800">
                                    الذكاء الاصطناعي
                                </DropdownMenuItem>
                            </DropdownMenuSubContent>
                        </DropdownMenuSub>
                        {/* Design Section */}
                        <DropdownMenuSub>
                            <DropdownMenuSubTrigger className="hover:bg-gray-800">
                                قسم التصميم
                            </DropdownMenuSubTrigger>
                            <DropdownMenuSubContent
                                className="bg-[#1a1b20] text-white border border-gray-700 min-w-[180px]"
                            >
                                <DropdownMenuItem className="hover:bg-gray-800">
                                    تصميم الجرافيك
                                </DropdownMenuItem>
                                <DropdownMenuItem className="hover:bg-gray-800">
                                    UI / UX
                                </DropdownMenuItem>
                            </DropdownMenuSubContent>
                        </DropdownMenuSub>

                        {/* Business Section */}
                        <DropdownMenuSub>
                            <DropdownMenuSubTrigger className="hover:bg-gray-800">
                                قسم الأعمال
                            </DropdownMenuSubTrigger>
                            <DropdownMenuSubContent
                                className="bg-[#1a1b20] text-white border border-gray-700 min-w-[180px]"
                            >
                                <DropdownMenuItem className="hover:bg-gray-800">
                                    التسويق
                                </DropdownMenuItem>
                                <DropdownMenuItem className="hover:bg-gray-800">
                                    ريادة الأعمال
                                </DropdownMenuItem>
                            </DropdownMenuSubContent>
                        </DropdownMenuSub>
                    </DropdownMenuContent>
                </DropdownMenu>

                <span className="text-red-600 text-2xl font-bold">tadarab</span>
            </div>

            {/* Mobile Dropdown */}
            {menuOpen && (
                <div className="absolute top-[52px] left-0 w-full bg-[#0a0b0f] flex flex-col items-center gap-4 py-4 lg:hidden z-50 border-t border-gray-800">
                    <Button variant="ghost" size={'icon'} className="w-12 h-12 text-white absolute top-0 right-2 bg-gray-500 rounded-full " onClick={() => setMenuOpen(false)}>
                        <IoMdClose  className="!size-6"/>
                    </Button>
                    <Button variant="ghost" className="w-11/12 text-white">
                        تسجيل الدخول
                    </Button>
                    <Button className="w-11/12 bg-[#302e73] text-white hover:bg-[#3c3a85]">
                        تدرب بلا حدود ✨
                    </Button>
                    <Link href="#" className="w-11/12 text-center hover:text-gray-300">
                        تدرب كمدرب
                    </Link>
                    <Link href="#" className="w-11/12 text-center hover:text-gray-300">
                        تدريب للأعمال
                    </Link>  
                    <Link href="#" className="w-11/12 text-center hover:text-gray-300">
                        استكشف الأقسام
                    </Link>
                </div>
            )}
        </nav>
    )
}
