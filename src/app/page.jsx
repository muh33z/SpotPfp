import styles from "./page.css"
import Navbar from "@/components/Navbar"
import Downloader from "@/components/Downloader";

export default function Home() {
  return (
    <main>
      <Navbar />

      <Downloader />
    </main>
  );
}
