import Image from "next/image"
import { Button } from "@/components/ui/button"

export const SubscribeSection = () => {
    return (
        <section className="relative lg:min-h-[500px] bg-[linear-gradient(90deg,rgba(5,16,21,1)_0%,rgba(33,106,88,1)_90%)] rounded-2xl overflow-hidden m-0 lg:m-20">
            <Image
                src="/images/Banners/subscribeNow-bg.png"
                alt="tadarab subscribe"
                width={1240}
                height={500}
                className="rounded-xl object-fill absolute w-full h-full z-10"
            />
            <div className="relative flex flex-col text-center text-white max-w-lg gap-6 p-8 lg:p-16 mx-auto z-20">
                <h2 className="text-xl lg:text-3xl font-bold leading-snug">
                    ابدأ رحلة التعلم مع tadarab <span className="text-[#60D2B4] text-3xl lg:text-4xl"> بلا حدود</span>
                </h2>
                <p className="text-base font-normal opacity-90">
                    تعلم مع أكثر من 1000 دورة تدريبية في مختلف المجالات بالاشتراك الواحد فقط
                </p>
                <p className="text-sm opacity-70">اشتراكات تبدأ من 10,000 د.ب شهرياً</p>
                <Button variant={'ghost'} className="bg-[#60D2B4] text-black hover:bg-gray-400 hover:text-white">
                    اشترك الآن
                </Button>
            </div>
        </section>
    )
}
