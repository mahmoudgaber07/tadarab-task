'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import { Navigation } from 'swiper/modules'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { IoIosArrowBack } from 'react-icons/io'
import {JobBagIcon,ChildIcon,LaptopIcon,LanguageSciencesIcon,SelfDevelopmentIcon,ArttIcon,HomeIcon} from '../../../../public/icons/Icons'
const features = [
    {
        id: 1,
        items: [
            { icon: <JobBagIcon />, text: 'ريادة الأعمال' },
            { icon: <SelfDevelopmentIcon />, text: 'تطوير الذات' },
        ],
    },
    {
        id: 2,
        items: [
            { icon: <ChildIcon />, text: 'تربية الأبناء' },
            { icon: <ArttIcon />, text: 'الفنون وتنمية المواهب' },
        ],
    },
    {
        id: 3,
        items: [
            { icon: <LaptopIcon />, text: 'نظم المعلومات' },
            { icon: <HomeIcon />, text: 'تنسيق المنزل والتصميم الداخلي' },
        ],
    },
    {
        id: 4,
        items: [
            { icon: <LanguageSciencesIcon />, text: 'العلوم واللغة' },
            // { icon: <LanguageSciencesIcon />, text: 'أفكار جديدة تلهمك يوميًا' },
        ],
    },
]

const CourseSections = () => {
    return (
        <section className="my-16 px-6">
            <div className="flex justify-between items-center mb-6">
                <div className='flex items-center gap-3 mb-6 text-lg lg:text-3xl font-bold'>
                    <h2 className="text-white">أفسام</h2>
                    <span className='text-secondary'>الدورات</span>
                </div>
                <Button variant={'link'} asChild className='text-white'>
                    <Link href={'#'}>
                        جميع الدورات
                        <IoIosArrowBack />
                    </Link>
                </Button>
            </div>
            <div className="relative">
                <Swiper
                    modules={[Navigation]}
                    navigation={{
                        nextEl: '.swiper-courseSection-button-next',
                    }}
                    spaceBetween={0}
                    slidesPerView={1}
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                        },
                        640: {
                            slidesPerView: 2,
                        },
                        768: {
                            slidesPerView: 3,
                        },
                        1024: {
                            slidesPerView: 4,
                        },
                    }}
                >
                    {features.map((feature) => (
                        <SwiperSlide key={feature.id}>
                            <div className="flex flex-col items-start justify-center gap-5 text-center">
                                {feature.items.map((item, idx) => (
                                    <div key={idx} className="p-[1.28px] rounded-3xl bg-[linear-gradient(180deg,rgba(109,220,255,0.7)_0%,rgba(127,96,249,0.7)_51.92%,rgba(0,4,13,0.7)_100%)]">
                                        <div className="flex items-center justify-center gap-3 bg-[#272a31] text-white text-lg rounded-3xl px-3 py-2">
                                            <span className="text-xl">{item.icon}</span>
                                            <span className='font-bold text-2xl'>{item.text}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
                <div className="absolute top-1/2 -translate-y-1/2 left-0 z-20">
                    <Button variant="outline" size="icon" className='swiper-courseSection-button-next rounded-full shadow-md bg-[#FFFFFF1A] hover:bg-[#ffffff3b] cursor-pointer'>
                        <IoIosArrowBack className='!size-6 text-white' />
                    </Button>
                </div>
            </div>
        </section>
    )
}

export default CourseSections
