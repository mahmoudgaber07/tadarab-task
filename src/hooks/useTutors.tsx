"use client"
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/lib/axiosInstance';
import { TutorType } from '@/types/TutorTypes';

export const useTutors = ({ page = 1, per_page = 10 }: { page?: number; per_page?: number }) => {
    return useQuery({
        queryKey: ['tutors'],
        queryFn: async () => {
            const response = await axiosInstance.get(`/tutors?&page=${page}&per_page=${per_page}`);
            return response.data.data as TutorType[];
        },
    });
};