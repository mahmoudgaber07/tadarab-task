import { Button } from '@/components/ui/button'
import Image from 'next/image'
const HelpSection = () => {
    return (
        <section className='my-10'>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 justify-items-center items-center lg:max-h-[460] bg-[#0d1119] py-10">
                <div className='w-full'>
                    <Image
                        src="/images/Banners/hero-phone-banner.png"
                        alt="tadarab for business"
                        width={519}
                        height={560}
                        className="rounded-xl object-contain w-full h-[250px] lg:h-[450px] -mt-10 lg:-mt-20"
                    />
                </div>
                <div className='w-full text-center lg:text-right'>
                    <h1 className="text-white/70 mt-10 text-2xl lg:text-4xl font-bold">
                        تحتاج مساعدة أو استفسار؟
                    </h1>
                    <p className="text-white/70 mt-10 text-lg">
                        قم بالتواصل معنا عبر WhatsApp
                    </p>
                    <Button className="mt-4 bg-secondary text-white hover:bg-gray-200 hover:text-black rounded-full px-8 py-2">
                        تواصل معنا
                    </Button>
                </div>
            </div>
        </section>
    )
}

export default HelpSection