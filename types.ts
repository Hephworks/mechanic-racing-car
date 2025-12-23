export interface CurriculumItem {
  id: string;
  title: string;
  description: string;
  icon: 'engine' | 'aero' | 'pit' | 'telemetry';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
}
