import Link from 'next/link'
import React from 'react'

const Header = () => {
    return (
        <header className='h-12 backdrop-blur-[100px] bg-[linear-gradient(90deg,rgba(2,0,36,1)_0%,rgba(41,41,81,1)_71%)]'>
            <div className="flex items-center justify-center gap-3 px-4 py-2 md:px-8 h-full">
                <Link href="/" className="text-xs lg:text-sm text-white ml-2 underline">اشترك الان</Link>
                <p className="text-xs lg:text-sm font-normal lg:font-bold text-white">
                    خصم 80% بمناسبة شهر رمضان الكريم
                <span className="hidden lg:inline"> لفترة محدودة</span>
                </p>
            </div>
        </header>
    )
}

export default Header