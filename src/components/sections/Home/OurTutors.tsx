"use client";

import { useTutors } from "@/hooks/useTutors";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TutorType } from "@/types/TutorTypes";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useState } from "react";
import Link from "next/link";
import { SkeletonLoader } from "@/components/shared/LoaderSkeleton";

const OurTutors = () => {
    const { data, isLoading } = useTutors({ page: 1, per_page: 10 });
    const [activeIndex, setActiveIndex] = useState(0);

    if (isLoading) return <SkeletonLoader className="mt-20" variant="grid-four-cards" count={4} />;

    return (
        <section className="relative my-16 px-6 lg:px-10 text-center overflow-hidden">
            {/* Header */}
            <div className="flex justify-between items-center mb-10">
                <h2 className="text-2xl lg:text-4xl font-bold text-white">
                    نخبة من مدربي <span className="text-red-600">الوطن العربي</span>
                </h2>
                <Button variant={'link'} asChild className='text-white'>
                    <Link href={'#'}>
                        المزيد
                        <IoIosArrowBack />
                    </Link>
                </Button>
            </div>

            {/* Swiper */}
            <div className="relative py-10">
                <Swiper
                    modules={[Navigation]}
                    navigation={{
                        nextEl: ".swiper-ourTutors-button-next",
                        prevEl: ".swiper-ourTutors-button-prev",
                    }}
                    spaceBetween={10}
                    slidesPerView={1}
                    centeredSlides={true}
                    loop={true}
                    breakpoints={{
                        0: { slidesPerView: 1 },
                        640: { slidesPerView: 2 },
                        768: { slidesPerView: 3 },
                        1024: { slidesPerView: 4 },
                        1280: { slidesPerView: 5 },
                    }}
                    onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                    className="[&_.swiper-slide-active]:h-[420px]
                    [&_.swiper-slide]:h-[390px]
                    [&_.swiper-slide-active]:scale-[1.02]
                    !overflow-visible transition-all duration-500"
                >
                    {data?.map((tutor: TutorType, index: number) => {
                        const isActive = index === activeIndex;
                        return (
                            <SwiperSlide key={tutor.id} className="flex justify-center !w-[274px] h-[400px]">
                                <Card
                                    className={`relative overflow-hidden border-0 bg-[#0B0C12] text-white rounded-2xl shadow-lg transition-all duration-700 ease-in-out p-0 ${isActive ? "-mt-[20px] scale-[1.05]" : "mt-0 scale-100 opacity-90"
                                        }`}
                                >
                                    <CardHeader className="p-0">
                                        <div className="relative w-full h-[400px]">
                                            <Image
                                                src={
                                                    tutor.avatar_url.split("?disposition=inline")[0] ||
                                                    "https://images.unsplash.com/photo-1740252117070-7aa2955b25f8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=880"
                                                }
                                                alt={tutor.name}
                                                width={274}
                                                height={400}
                                                quality={100}
                                                className="object-cover w-full h-full transition-all duration-500"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
                                        </div>
                                    </CardHeader>
                                    <CardContent className="absolute bottom-4 left-0 right-0 px-4 text-start">
                                        <CardTitle className="text-lg font-semibold">
                                            {tutor.name}
                                        </CardTitle>
                                        <p className="text-sm text-gray-300">{tutor.title}</p>
                                    </CardContent>
                                </Card>
                            </SwiperSlide>
                        );
                    })}
                </Swiper>

                {/* Prev Button */}
                <div className="absolute top-1/2 -translate-y-1/2 left-0 lg:-left-10 z-20">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="swiper-ourTutors-button-next rounded-full shadow-md bg-[#FFFFFF1A] hover:bg-[#ffffff3b] cursor-pointer"
                    >
                        <IoIosArrowBack className="!size-6 text-white" />
                    </Button>
                </div>

                {/* Next Button */}
                <div className="absolute top-1/2 -translate-y-1/2 right-0 lg:-right-10 z-20">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="swiper-ourTutors-button-prev rounded-full shadow-md bg-[#FFFFFF1A] hover:bg-[#ffffff3b] cursor-pointer"
                    >
                        <IoIosArrowForward className="!size-6 text-white" />
                    </Button>
                </div>
            </div>

            {/* Footer Text */}
            <p className="text-white/70 mt-10 text-lg">
                هل تريد الإنضمام إلى منصة تدرب التعليمية كمدرب؟
            </p>
            <Button className="mt-4 bg-white text-black hover:bg-gray-200 rounded-full px-8 py-2">
                انضم الآن
            </Button>
        </section>
    );
};

export default OurTutors;
