import {images} from '../assets';
import type {ImageSourcePropType} from 'react-native';

export type OnboardingSlide = {
  id: string;
  image: ImageSourcePropType;
  title: string;
  subtitle: string;
  ctaLabel: string;
};

export const onboardingSlides: OnboardingSlide[] = [
  {
    id: 'welcome',
    image: images.onboard1,
    title: 'Welcome to Darts Legends',
    subtitle: 'Explore the history and traditions of darts.',
    ctaLabel: 'Continue',
  },
  {
    id: 'champions',
    image: images.onboard2,
    title: 'Meet the Champions',
    subtitle: 'Learn about the legends who shaped the sport.',
    ctaLabel: 'Continue',
  },
  {
    id: 'timeline',
    image: images.onboard3,
    title: 'Follow the Timeline',
    subtitle: 'Discover important moments across decades.',
    ctaLabel: 'Continue',
  },
  {
    id: 'learn',
    image: images.onboard4,
    title: 'Quiz and Learn',
    subtitle: 'Test your knowledge with quizzes and challenges.',
    ctaLabel: 'Get Started',
  },
];
