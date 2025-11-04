import Image from "next/image"

export const WorldwideCounter = () => {
    return (
        <section className="bg-black text-white py-20 lg:px-6 text-center">
            <div className="max-w-5xl mx-auto">
                <div className="relative w-full flex justify-center mb-8">
                    <Image
                        src="/images/Banners/worldwide-bg.png"
                        alt="خريطة الوطن العربي"
                        width={800}
                        height={500}
                        className="opacity-90 object-contain"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <h2 className="text-2xl lg:text-5xl font-bold text-white mb-2">أكثر من</h2>
                        <h2 className="text-4xl lg:text-6xl font-bold lg:font-extrabold text-secondary mb-2">300,000 متعلم</h2>
                        <p className="text-2xl lg:text-5xl mb-2">في الوطن العربي</p>
                        <p className="text-base lg:text-lg font-normal text-gray-400 my-8">منصة تدرب الرائدة في مجال التدريب في الخليج والوطن العربي منذ أكثر من 10 سنوات في مجال التعلم من بعد </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 justify-around gap-5 lg:gap-8 mt-8 text-xl">
                    <div className="flex flex-col gap-2"><span className="text-secondary text-3xl font-bold">+4 آلاف</span> ساعة تدريبية</div>
                    <div className="flex flex-col gap-2"><span className="text-secondary text-3xl font-bold">+1100</span> دورة تدريبية</div>
                    <div className="flex flex-col gap-2"><span className="text-secondary text-3xl font-bold">+600</span> خبير ومدرب</div>
                    <div className="flex flex-col gap-2"><span className="text-secondary text-3xl font-bold">+10</span> سنوات خبرة</div>
                </div>
            </div>
        </section>
    )
}
