'use client';

import { useCourses } from '@/hooks/useCourses';
import { CourseCard } from '../CourseCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Button } from '@/components/ui/button';
import { IoIosArrowBack } from 'react-icons/io';
import { Navigation } from 'swiper/modules';
import Link from 'next/link';
import { SkeletonLoader } from '@/components/shared/LoaderSkeleton';

export const FreeCourses = () => {
    const { data, isLoading } = useCourses({ scope: 'free' });

    if (isLoading) return <SkeletonLoader className='mt-20' variant="grid-four-cards" count={4} />;

    return (
        <section className="my-10 px-8">
            <div className="flex justify-between items-center mb-6">
                <div className='flex items-center gap-3 mb-6 text-lg lg:text-3xl font-bold'>
                    <h2 className="text-white">الدورات </h2>
                    <span className='text-secondary'>المجانية</span>
                </div>
                <Button variant={'link'} asChild className='text-white'>
                    <Link href={'#'}>
                        المزيد
                        <IoIosArrowBack />
                    </Link>
                </Button>
            </div>
            <div className="relative">

                <Swiper spaceBetween={16} slidesPerView="auto" modules={[Navigation]}
                    navigation={{
                        nextEl: '.swiper-freeCourses-button-next',
                    }}
                >
                    {data?.map(course => (
                        <SwiperSlide key={course.id} style={{ width: 'auto' }}>
                            <CourseCard course={course} />
                        </SwiperSlide>
                    ))}
                </Swiper>
                <div className="absolute top-1/2 -translate-y-1/2 left-0 z-20">
                    <Button variant="outline" size="icon" className='swiper-freeCourses-button-next rounded-full shadow-md bg-[#FFFFFF1A] hover:bg-[#ffffff3b] cursor-pointer'>
                        <IoIosArrowBack className='!size-6 text-white' />
                    </Button>
                </div>
            </div>
        </section>
    );
};
