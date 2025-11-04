'use client';

import { Button } from '@/components/ui/button';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

interface Props {
    selected: string | number;
    onSelect: (value: string) => void;
}

export const FilterSlider = ({ selected, onSelect }: Props) => {
    const courseFilters = [
        { label: 'الكل', value: 'all' },
        { label: 'ريادة الأعمال', value: 'entrepreneurship' },
        { label: 'التسويق', value: 'marketing' },
        { label: 'القيادة', value: 'leadership' },
        { label: 'المهارات الشخصية', value: 'personal_skills' },
        { label: 'التكنولوجيا', value: 'technology' },
    ];
    return (
        <Swiper spaceBetween={8} slidesPerView="auto" className="mb-4">
            {courseFilters.map(filter => (
                <SwiperSlide key={filter.value} style={{ width: 'auto' }}>
                    <Button
                        variant={selected === filter.value ? 'default' : 'outline'}
                        className="text-sm text-white border-gray-500"
                        onClick={() => onSelect(filter.value)}
                    >
                        {filter.label}
                    </Button>
                </SwiperSlide>
            ))}
        </Swiper>
    );
};
