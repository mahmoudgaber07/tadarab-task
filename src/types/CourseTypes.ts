export interface CourseType {
  id: number;
  title: string;
  title_en: string;
  image_url: string;
  slug: string;
  reviews_average: number;
  video_duration: number;
  enrollments_count: number;
  created_at: string;
  labels: Label[];
  price: number;
  discounted_price: number;
  discounted_price_usd: string;
  currency_code: string;
  tutor: Tutor;
  topics: Topic[];
  sections: Section[];
  learners: number;
  watching_hours: number;
  is_in_cart: boolean;
  is_in_favorites: boolean;
  is_purchased: boolean;
  is_in_user_subscription: boolean;
  enrollment_details: EnrollmentDetails | null;
}

export interface Label {
  en: string;
  ar: string;
}

export interface Tutor {
  id: number;
  name: string;
  avatar_url: string;
  name_en: string;
}

export interface Topic {
  id: number;
  title: string;
  title_en: string;
  parent_id: number | null;
  cover_url: string;
  icon_svg_url: string;
  color: string;
  slug: string;
  icon: string;
  parent: ParentTopic | null;
}

export interface ParentTopic {
  id: number;
  title: string;
  title_en: string;
  parent_id: number | null;
  cover_url: string;
  icon_svg_url: string;
  color: string;
  slug: string;
  icon: string;
  parent: ParentTopic | null;
}

export interface Section {
  id: number;
  position: number;
  lessons: Lesson[];
}

export interface Lesson {
  id: number;
  name: string;
  video_id: string;
  video_duration: string;
}

export type EnrollmentDetails = Record<string, unknown> | null;
