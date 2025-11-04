import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/lib/axiosInstance';
import { CourseType } from '@/types/CourseTypes';

type UseCoursesParams = {
    scope?: string;
    page?: number;
    per_page?: number;
    category?: string | number;
};

export const useCourses = ({
    scope = 'popular',
    page = 1,
    per_page = 10,
    category,
}: UseCoursesParams) => {
    return useQuery({
        queryKey: ['courses', scope, category, page],
        queryFn: async () => {
            const filters = new URLSearchParams();

            if (scope) filters.append('filters[scope]', scope);
            if (category && category !== 'all') {
                filters.append('filters[parent]', `[${category}]`);
            }

            filters.append('page', String(page));
            filters.append('per_page', String(per_page));

            const response = await axiosInstance.get(`/courses?${filters.toString()}`);
            return response.data.data as CourseType[];
        },
    });
};
