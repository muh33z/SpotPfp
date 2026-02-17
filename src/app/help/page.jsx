import Navbar from "@/components/Navbar"
import Help from "@/components/Help"
import Footer from "@/components/Footer"

export const metadata = {
  title: "Help - How to Download Spotify Album Art",
  description: "Step-by-step guide on how to download Spotify album art using SpotPFP. Learn to get high-quality album covers for your profile pictures.",
  openGraph: {
    title: "Help - How to Download Spotify Album Art | SpotPFP",
    description: "Step-by-step guide on how to download Spotify album art using SpotPFP.",
  },
  twitter: {
    title: "Help - How to Download Spotify Album Art | SpotPFP",
    description: "Step-by-step guide on how to download Spotify album art using SpotPFP.",
  },
}

export default function HelpPage() {
  return (
    <main>
      <Navbar />
      <Help />
      <Footer />
    </main>
  )
}
