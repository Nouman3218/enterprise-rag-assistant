import Link from "next/link";

import UserMenu from "./UserMenu";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {

  return (

    <header className="navbar">

      <Link
        href="/"
        className="logo"
      >

        🤖 Enterprise RAG

      </Link>

      <div className="navbar-right">

        <ThemeToggle />

        <UserMenu />

      </div>

    </header>

  );

}