"use client";

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

type FAQCategory = {
    title: string;
    items: { question: string; answer: string }[];
};

const faqData: FAQCategory[] = [
    {
        title: "تدرب بلا حدود",
        items: [
            {
                question: "ما هو اشتراك تدرب بلا حدود؟",
                answer:
                    "تعلم مع أكثر من 1000 دورة تدريبية في مختلف المجالات باللغة العربية، بإشتراك واحد فقط يمكنك مشاهدتها الآن عبر تدرب بلا حدود.",
            },
            {
                question: "هل يمكنني مشاهدة كل الدورات بالاشتراك؟",
                answer:
                    "نعم، جميع الدورات متاحة للمشتركين في تدرب بلا حدود دون أي رسوم إضافية.",
            },
            {
                question: "كيف اشترك في نظام تدرب بلا حدود؟",
                answer:
                    "يمكنك الاشتراك بسهولة من خلال موقع تدرب واختيار خطة الاشتراك المناسبة لك.",
            },
        ],
    },
    {
        title: "نظام الدفع",
        items: [
            {
                question: "ما هو اشتراك تدرب بلا حدود؟",
                answer:
                    "يمكنك الدفع باستخدام بطاقات الائتمان أو المحافظ الإلكترونية المعتمدة في بلدك.",
            },
            {
                question: "هل يمكنني مشاهدة كل الدورات بالاشتراك؟",
                answer:
                    "نعم، فور الدفع يمكنك الوصول الكامل لجميع الدورات ضمن خطة الاشتراك.",
            },
            {
                question: "كيف اشترك في نظام تدرب بلا حدود؟",
                answer:
                    "بعد اختيار خطة الاشتراك المناسبة، سيتم توجيهك لصفحة الدفع الآمنة لإتمام العملية.",
            },
        ],
    },
    {
        title: "الشهادات التدريبية",
        items: [
            {
                question: "ما هو اشتراك تدرب بلا حدود؟",
                answer:
                    "يتيح لك الاشتراك الوصول إلى الدورات التي توفر شهادات معتمدة بعد إتمامها.",
            },
            {
                question: "هل يمكنني مشاهدة كل الدورات بالاشتراك؟",
                answer:
                    "نعم، جميع الدورات التي تشمل شهادات ستكون متاحة لك بعد الاشتراك.",
            },
            {
                question: "كيف اشترك في نظام تدرب بلا حدود؟",
                answer:
                    "سجل في تدرب واختر الخطة المناسبة لتبدأ تعلمك مع إمكانية الحصول على شهادة.",
            },
        ],
    },
];

const FAQSection = () => {
    return (
        <section className="bg-[#050A0F] text-white py-20 px-6 lg:px-20">
            <div className="text-center lg:text-right mb-10">
                <h2 className="text-3xl font-bold mb-2">أكثر الأسئلة الشائعة</h2>
                <p className="text-gray-400 text-lg">تدرب بلا حدود</p>
            </div>

            <div className="flex flex-col gap-14">
                {faqData.map((category, index) => (
                    <div key={index} className="space-y-4">
                        <h3 className="text-xl font-bold text-center lg:text-right mb-6">
                            {category.title}
                        </h3>
                        <Accordion type="single" collapsible className="space-y-3">
                            {category.items.map((item, i) => (
                                <AccordionItem
                                    key={i}
                                    value={`item-${index}-${i}`}
                                    className="bg-[#10151C] border-none rounded-2xl px-4 text-right"
                                >
                                    <AccordionTrigger className="text-white text-right hover:no-underline">
                                        {item.question}
                                    </AccordionTrigger>
                                    <AccordionContent className="text-gray-300 leading-relaxed pr-2 pb-3">
                                        {item.answer}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FAQSection;
