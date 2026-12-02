
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link href="/" className="logo">
        MyPortfolio<span>.</span>
      </Link>

      <div className="nav-links">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/experience">Experience</Link>
        <Link href="/skills">Skills</Link>
        <Link href="/achievements">Achievements</Link>
        <Link href="/contact">Contact</Link>
      </div>

      <ThemeToggle />
    </nav>
  );
}
