'use client'

import { useState } from "react"
import styles from "./page.css"
import Navbar from "@/components/Navbar"
import Downloader from "@/components/Downloader"
import HelpModal from "@/components/HelpModal"

export default function Home() {
  const [isHelpOpen, setIsHelpOpen] = useState(false)

  return (
    <main>
      <Navbar onHelpClick={() => setIsHelpOpen(true)} />
      <Downloader />
      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
    </main>
  );
}
