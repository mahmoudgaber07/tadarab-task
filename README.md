# 🗂️ Tadarab-Task

A **Tadarab Home page** built using **React + TypeScript**, and **TanStack React Query v5** for data synchronization with a staging REST API (`tadarab api`).

---

## 🚀 Features

- 🪶 **tadarab home page resposive design** — Banner, Best Selling Courses, Review New Courses, Comming soon courses, categories of courses , Free Courses, subscripe section   
- 🔍 **filter best seller courses** — Filter tasks by course type  
- ⚡ **Optimistic UI** — Shadcn,Tailwindcss and Instant updates using TanStack Query  
- 💾 **Staging API** — Powered by `tadarab api`

---

## 🏗️ Project Structure

app/
├── lib/
│  └── api/
│    └── axiosInstance.ts # Configured Axios instance for API requests
│
├── assets/
│ └── images/ # Static image assets
│
├── styles/
│  └── global.css.ts # global styles
│  
├── components/
│  └──────── layout/
│            └── Header.tsx # Header of project
│            └── Navbar.tsx # Navbar of project
│            └── Footer.tsx # Footer of project
│  └──────── sections/ 
│            └── Home/
│                └── Banner.tsx # Banner of homepage
│                └── BestSeller.tsx # BestSeller section of homepage
│                └── ComingSoonCourses.tsx # ComingSoon Courses section of homepage
│                └── CourseSections.tsx # CourseSections section of homepage
│                └── ExploreMore.tsx # ExploreMore section of homepage
│                └── FAQSection.tsx # FAQSection section of homepage
│                └── FreeCourses.tsx # FreeCourses section of homepage
│                └── HelpSection.tsx # HelpSection section of homepage
│                └── NewCourses.tsx # NewCourses section of homepage
│                └── OurTutors.tsx # OurTutors section of homepage
│                └── SubscribeSection.tsx # SubscribeSection section of homepage
│                └── WorldwideCounter.tsx # WorldwideCounter section of homepage
│             └── CourseCard.tsx # CourseCard using in best seller and new Courses and free courses component of homepage
│             └── FilterSlider.tsx # FilterSlider of best selling courses section of homepage
│  └──────── shared/ 
│             └── FullPageLoading.tsx # page loading of layout
│             └── LoaderSkeleton.tsx # sections loading of skeleton
│  └──────── ui/ 
│             └── accordion.tsx       # shadcn main component
│             └── badge.tsx           # shadcn main component
│             └── button.tsx          # shadcn main component
│             └── dropdown-menu.tsx   # shadcn main component
│             └── navigation-menu.tsx # shadcn main component
│             └── separator.tsx       # shadcn main component
│             └── skeleton.tsx        # shadcn main component
│
│
│
├── hooks/
│ └── useCourses.tsx # React Query hooks for fetching/mutating courses
│ └── useTutors.tsx # React Query hooks for fetching/mutating tutors
│
├── providers/
│ ├── providers.tsx # container of all providers
│ └── ReactQueryProvider.tsx # Root tanstack react quey provider configuration
│
├── types/
│ └── CourseTypes.ts # TypeScript interfaces for Courses objects
│ └── TutorTypes.ts # TypeScript interfaces for Tutors objects
│
│
└── app/ 
│  └── (routes)/   # project grouped main pages of project
│  └── layout.tsx  # project main layout component
│  └── page.tsx    # project main Home page

## ⚙️ Tech Stack

| Layer              | Technology                       |
|--------------------|----------------------------------|
| **Frontend**       | Nextjs 15 + TypeScript           |
| **Data Fetching**  | Axios + TanStack React Query (v5)|
| **UI Components**  | shadcnUI + tailwindcss + swiperjs|
| **API**            | tadarab staging api              |

## ⚙️ run project
   ```bash
        npm run dev
        # or
        yarn dev
        # or
        pnpm dev
        # or
        bun dev
