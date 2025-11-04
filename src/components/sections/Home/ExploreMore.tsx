'use client'
import Image from "next/image"
import { Button } from "@/components/ui/button"

export const ExploreMore = () => {
    return (
        <section className="relative flex flex-col items-center gap-10 bg-[#0D0D0D] text-white overflow-hidden">
            <Image
                src="/images/Banners/exploreMore-bg.png"
                alt="tadarab for business"
                width={500}
                height={600}
                className="rounded-xl object-cover w-full absolute"
            />
            <div className="relative w-full z-10 my-20 lg:my-32 flex flex-col items-center lg:items-start">
                <div className="max-w-xl space-y-4 text-center lg:text-right">
                    <h2 className="text-3xl font-bold mb-5">
                        <span className="text-3xl lg:text-5xl text-secondary mx-2">tadarab</span>
                        for business
                    </h2>
                    <h2 className="text-2xl lg:text-4xl font-bold">
                        اكتشف عالم تدرب للأعمال
                    </h2>
                    <p className="text-sm lg:text-lg text-gray-400">
                        تحديات سوق العمل لا تنتهي. طور مهارات موظفيك لتناسب مع اقتصاد اليوم.
                        اختر الدورات التدريبية التي تناسب أهداف عملك وتواصل معنا الآن.
                    </p>
                    <Button className="bg-red-600 text-white w-fit">اعرف المزيد</Button>
                </div>
            </div>
                <Image
                    src="/images/Banners/explore-company.png"
                    alt="tadarab for business"
                    width={500}
                    height={600}
                    className="rounded-xl object-cover w-full absolute bottom-0"
                />
        </section>
    )
}
