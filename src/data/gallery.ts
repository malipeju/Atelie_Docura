import { images } from '../config/images'

export interface GalleryImage {
  id: string
  src: string
  alt: string
  width: number
  height: number
  category: string
}

export const galleryImages: GalleryImage[] = images.gallery.map((item, i) => ({
  id: String(i + 1),
  src: item.src,
  alt: item.alt,
  width: 600,
  height: i % 2 === 0 ? 800 : 500,
  category: item.category,
}))
