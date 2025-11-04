'use client';

import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const comingSoonCourses = [
    {
        id: 1,
        title: 'نصائح هامة للشباب قبل الزواج',
        tutor: 'سالم عبدالله',
        image: '/images/Banners/coomingsoonBanner.png',
    },
    {
        id: 2,
        title: 'مهارات التواصل الفعّال',
        tutor: 'أحمد السبيعي',
        image: '/images/Banners/coomingsoonBanner.png',
    },
    {
        id: 3,
        title: 'فن إدارة الوقت',
        tutor: 'خالد محمد',
        image: '/images/Banners/coomingsoonBanner.png',
    },
];

const ComingSoonCourses = () => {
    return (
        <section className="my-10 px-8">
            <div className="flex items-center gap-3 mb-10 text-lg lg:text-3xl font-bold">
                <h2 className="text-white">دورات و ورش</h2>
                <span className="text-secondary">تدريبية قادمة</span>
            </div>
            <div className="relative">
                <Swiper
                    modules={[Pagination]}
                    pagination={{
                        clickable: true,
                        renderBullet: (index, className) =>
                            `<span class="${className} inline-block w-20 h-[3px] bg-gray-500 transition-all duration-300"></span>`,
                    }}
                    spaceBetween={20}
                    slidesPerView={1}
                    className="[&_.swiper-pagination]:flex [&_.swiper-pagination]:justify-center [&_.swiper-pagination]:gap-2 pb-10
                 [&_.swiper-pagination-bullet-active]:!bg-white 
                   [&_.swiper-pagination-bullet-active]:!w-20 
                   [&_.swiper-pagination-bullet-active]:!h-[3px] 
                   [&_.swiper-pagination-bullet-active]:!rounded-none 
                   [&_.swiper-pagination-bullet]:!rounded-none  
                 [&_.swiper-pagination-bullet]:!bg-white 
                   [&_.swiper-pagination-bullet]:!w-20 
                   [&_.swiper-pagination-bullet]:!h-[3px]">
                    {comingSoonCourses.map((course) => (
                        <SwiperSlide key={course.id}>
                            <div className="grid grid-col-1 lg:grid-cols-2 gap-5 items-center h-[500px] relative">
                                <div className="max-w-xl absolute inset-0 flex flex-col items-center lg:items-start justify-end text-center lg:text-start lg:relative">
                                    <Badge className="rounded-md text-black p-1 text-lg bg-white mb-5 px-2">
                                        قريبا
                                    </Badge>
                                    <h1 className="text-lg lg:text-5xl font-bold mb-5 text-white">
                                        {course.title}
                                    </h1>
                                    <Separator className="text-gray-800 !w-[20px]" />
                                    <p className="text-3xl text-white my-3">{course.tutor}</p>
                                </div>
                                <Image
                                    src={course.image}
                                    alt={course.title}
                                    height={400}
                                    width={500}
                                    priority
                                    className="object-cover opacity-30 sm:opacity-60"
                                />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default ComingSoonCourses;
