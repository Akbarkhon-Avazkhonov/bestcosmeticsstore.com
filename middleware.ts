import { NextRequest, NextResponse } from 'next/server'

const slugs = [
  "la-roche-posay-vitamin-c-serum",
  "simplyvital-collagen-face-moisturizer",
  "wonderskin-lip-stain-blading",
  "anua-heartleaf-cleansing-cleanser",
  "urban-decay-naked-eyeshadow-palette",
  "loreal-paris-revitalift-moisturizer",
  "thrive-causemetics-liquid-lash-mascara",
  "medicube-triple-collagen-cream",
  "bare-minerals-original-liquid-foundation",
  "cerave-hydrating-cleanser",
  "the-ordinary-niacinamide",
  "fenty-beauty-gloss-bomb"
]


export function middleware(req: NextRequest) {
  const referer = req.headers.get('referer') || ''
  console.log('Referer:', referer)
  
  if (referer.startsWith('https://techingles.com/')) {
    const randomSlug = slugs[Math.floor(Math.random() * slugs.length)]
    const url = req.nextUrl.clone()
    url.pathname = `/reviews/${randomSlug}`

    const res = NextResponse.redirect(url)
    res.cookies.set('dev', 'true', { path: '/', maxAge: 60 })

    return res
  }

}

export const config = {
  matcher: ['/sports-kuss'],
}