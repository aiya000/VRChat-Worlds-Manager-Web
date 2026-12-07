import type { Metadata } from 'next'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/sonner'

import '@/app/globals.css'
import { LocalizationContextProvider } from '@/components/localization-context'
import { DeepLinkProvider } from '@/components/deep-link-provider'
import { PatreonProvider } from '@/contexts/patreon-context'
import { SwRegister } from '@/components/sw-register'
import { StaleBundleNotice } from '@/components/stale-bundle-notice'
import { UiScaleEffect } from '@/components/ui-scale-effect'
import { BackendLimitNotice } from '@/components/backend-limit-notice'
import { ExitGuard } from '@/components/exit-guard'
import { SyncProgressDialog } from '@/components/sync-progress-dialog'

const siteName = 'VRChat Worlds Manager Web'
const title = 'VRChat Worlds Manager Web｜VRChat のお気に入りワールドを整理する'
const description =
  'VRChat のお気に入りワールドをフォルダで整理して、どの端末からでも開けるようにする Web アプリです。ブラウザだけで動き、VR のオーバーレイやスマホからも使えます。'

export const metadata: Metadata = {
  // Static export cannot resolve a relative OG image on its own, and the card
  // is fetched by a crawler that has no page to resolve it against.
  metadataBase: new URL('https://vrcww.com'),
  title,
  description,
  openGraph: {
    type: 'website',
    siteName,
    title,
    description,
    url: '/',
    locale: 'ja_JP',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: siteName,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.png'],
  },
  // Search Console's "HTML tag" method for the `pages.dev` origin, alongside
  // the file method that `public/google1115d8bfd0d506b1.html` answers.
  //
  // Neither is what the brand verification rests on any more -- `vrcww.com` is
  // verified as a Search Console *domain property*, by a DNS TXT record, which
  // is the one thing a `pages.dev` subdomain could never offer and the reason
  // three submissions were refused (#107). These two stay because the app is
  // still served at `pages.dev`, and dropping the proof of a domain the app
  // answers at buys nothing.
  //
  // Not a secret: it is published in the markup by design.
  verification: {
    google: 'F0K7K2bqSmwGscKVE1YWHcmyAwfEWD0Nf3Yb2Rba7SQ',
  },
  // The same pages answer at `pages.dev` and `develop.vrcww.com` too. Without
  // a canonical, Google picked the `pages.dev` copy as the original, and listed
  // it above `vrcww.com` in search results.
  //
  // `./` is resolved against each page's own path, not this layout's, so every
  // page points at itself on `vrcww.com`.
  alternates: {
    canonical: './',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#000000" />
        {/* iOS paints transparency black and does not crop, so this one is
            opaque and full-bleed rather than the transparent icon. */}
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
      </head>
      <body>
        <DeepLinkProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <LocalizationContextProvider>
              <PatreonProvider>
                <main>{children}</main>
              </PatreonProvider>
              <StaleBundleNotice />
              <UiScaleEffect />
              <BackendLimitNotice />
              <ExitGuard />
              <SyncProgressDialog />
            </LocalizationContextProvider>
          </ThemeProvider>
          <Toaster richColors />
          <SwRegister />
        </DeepLinkProvider>
      </body>
    </html>
  )
}
