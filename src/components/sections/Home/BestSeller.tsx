'use client';

import { useCourses } from '@/hooks/useCourses';
import { CourseCard } from '../CourseCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Navigation } from 'swiper/modules';
import { FilterSlider } from '../FilterSlider';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { IoIosArrowBack } from "react-icons/io";
import { SkeletonLoader } from '@/components/shared/LoaderSkeleton';

export const BestSeller = () => {
    const [category, setCategory] = useState<string | number>('all');
    const { data, isLoading } = useCourses({ scope: 'best-seller', category });
    if (isLoading) return <SkeletonLoader className='mt-20' variant="grid-four-cards" count={4} />;
    return (
        <section className="my-10 px-8">
            <div className="flex justify-between items-center mb-6">
                <div className='flex items-center gap-3 text-lg lg:text-3xl font-bold'>
                    <h2 className="text-white">الدورات </h2>
                    <span className='text-secondary'>الأكثر مبيعا</span>
                </div>
                <Button variant={'link'} asChild className='text-white'>
                    <Link href={'#'}>
                        المزيد
                        <IoIosArrowBack />
                    </Link>
                </Button>
            </div>
            <FilterSlider selected={category} onSelect={setCategory} />
            <div className="relative">
                <Swiper spaceBetween={16} slidesPerView="auto" modules={[Navigation]}
                    navigation={{
                        nextEl: '.swiper-bestSaller-button-next',
                    }}>
                    {data?.map(course => (
                        <SwiperSlide key={course.id} style={{ width: 'auto' }}>
                            <CourseCard course={course} />
                        </SwiperSlide>
                    ))}
                </Swiper>
                <div className="absolute top-1/2 -translate-y-1/2 left-0 z-20">
                    <Button variant="outline" size="icon" className='swiper-bestSaller-button-next rounded-full shadow-md bg-[#FFFFFF1A] hover:bg-[#ffffff3b] cursor-pointer'>
                        <IoIosArrowBack className='!size-6 text-white' />
                    </Button>
                </div>
            </div>
        </section>
    );
};
