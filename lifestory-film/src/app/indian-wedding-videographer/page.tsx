import { permanentRedirect } from 'next/navigation'

export function generateMetadata() {
  return {
    title: 'Indian Wedding Videographer LA | LifeStory.Film',
  }
}

export default function IndianWeddingVideographer() {
  permanentRedirect('/south-asian-wedding-videographer')
}
