import styles from "./page.css"
import Navbar from "@/components/Navbar"
import Downloader from "@/components/Downloader"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <main>
      <Navbar />
      <Downloader />
      <Footer />
    </main>
  );
}
