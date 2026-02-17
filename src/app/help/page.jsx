import Navbar from "@/components/Navbar"
import Help from "@/components/Help"

export const metadata = {
  title: "Help - SpotPFP",
  description: "Learn how to download Spotify album art with SpotPFP",
}

export default function HelpPage() {
  return (
    <main>
      <Navbar />
      <Help />
    </main>
  )
}
