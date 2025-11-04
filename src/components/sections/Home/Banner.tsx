"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { FaArrowLeft } from "react-icons/fa"

export default function HeroSection() {
    return (
        <section className="relative overflow-hidden bg-black text-white h-[400px] lg:h-[600px]">
            {/* Background image on left */}
            <div className="absolute inset-0 w-full lg:w-[80%] h-[100%]">
                <Image
                    src="/images/Banners/banner-Image.png"
                    alt="background people"
                    fill
                    priority
                    className="object-cover opacity-30 sm:opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/100 via-black/60 to-black/100" />
                <div
                    className="hidden lg:block absolute opacity-50 mx-auto inset-0 backdrop-blur-[100px] bg-[linear-gradient(180deg,rgba(41,41,81,1)_0%,rgba(0,0,0,1)_100%)]"
                    style={{
                        borderRadius: "0% 100% 0% 100% / 0% 0% 100% 100%",
                    }}
                />
            </div>

            {/* Content container */}
            <div className="relative z-10 mx-auto max-w-7xl flex flex-col-reverse md:flex-row items-center justify-center lg:justify-end pt-5 gap-10">
                {/* Text content */}
                <div className="text-center max-w-md">
                    <h1 className="text-5xl md:text-6xl font-bold mb-4">
                        30
                        يوماً
                    </h1>
                    <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-gray-200">
                        كافية لتحقيق أهدافك
                    </h2>
                    <p className="text-gray-400 leading-relaxed mb-8 text-lg">
                        منصة تدرب الرائدة في مجال التدريب في الخليج و الوطن العربي منذ أكثر من 10 سنوات في مجال التعلم عن بعد
                    </p>

                    <Button className="bg-[#be1622] hover:bg-[#a5121d] text-white px-6 py-5 text-lg rounded-md">
                        <FaArrowLeft className="ml-2 inline-block" />
                        ابدأ التعلم الآن
                    </Button>
                </div>

                {/* Right image */}
                <div className="hidden lg:flex justify-center md:justify-end">
                    <Image
                        src="/images/Banners/hero-image.png"
                        alt="trainer"
                        width={511}
                        height={676}
                        className="w-[260px] sm:w-[350px] md:w-[380px] lg:w-[420px] h-auto object-contain"
                        priority
                    />
                </div>
            </div>
        </section>
    )
}
