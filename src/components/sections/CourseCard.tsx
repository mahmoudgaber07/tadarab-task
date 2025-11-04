import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CourseType } from '@/types/CourseTypes';
import Image from 'next/image';
import { FaPlay } from "react-icons/fa";
import { IoTime } from "react-icons/io5";
import { MdPeopleAlt } from "react-icons/md";
import { FaStar } from "react-icons/fa";
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

export const CourseCard = ({ course }: { course: CourseType }) => {
    return (
        <Card className="w-[335px] p-0 gap-2 bg-[#13141ECC] border-0">
            <div className='relative h-56'>
                <Image src={course.image_url.split("?disposition=inline")[0]} unoptimized alt={course.title} height={180} width={335} className="rounded-md mb-2" />
                {course.labels?.length > 0 && (
                    <Badge className="absolute top-2 right-2 rounded-md text-white p-1 text-xs bg-[#FFFFFF52]">
                        {course.labels[0].ar}
                    </Badge>
                )}
            </div>
            <CardContent className="px-4 py-2 text-right">
                <h3 className="text-base font-semibold text-white">{course.title}</h3>
                <div className='mb-2'>
                    <p className="text-sm text-white/50 mb-2">{course.tutor.name}</p>
                    <Separator className='text-gray-800 !w-[20px]' />
                </div>
                <div className="flex gap-2 items-center justify-start">
                    <div className="flex gap-1 items-center w-full text-sm text-white/50">
                        <FaStar />
                        {course.learners}
                    </div>
                    <div className="flex gap-1 items-center w-full text-sm text-white/50">
                        <IoTime />
                        {course.watching_hours} س
                    </div>
                    <div className="flex gap-1 items-center w-full text-sm text-white/50">
                        <MdPeopleAlt />
                        {course.learners} متعلم
                    </div>

                </div>
            </CardContent>
            <CardFooter className="p-1">
                <Button className="w-full bg-gray-900 text-white">
                    <FaPlay />
                    شاهد اعلان الدورة
                </Button>
            </CardFooter>
        </Card>
    )
};
