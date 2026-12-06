import type { Metadata } from 'next'

export function publicMetadata(title: string, description: string, path: string): Metadata {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: 'website', locale: 'pt_BR', siteName: 'Flat Free Brasil', images: [{ url: '/images/flat-free-product-hero.png', alt: 'Flat Free Brasil — selante para pneus' }] },
    twitter: { card: 'summary_large_image', title, description, images: ['/images/flat-free-product-hero.png'] },
  }
}
