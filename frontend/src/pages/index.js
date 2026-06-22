import { useEffect, useState } from "react";
import { useRouter } from "next/router";

import Navbar from "../components/Navbar";
import DashboardCards from "../components/DashboardCards";
import Sidebar from "../components/Sidebar";
import ChatBox from "../components/ChatBox";

export default function Home() {

  const router = useRouter();

  const [authorized, setAuthorized] = useState(false);

  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {

    if (typeof window === "undefined") return;

    const token = localStorage.getItem("token");

    if (!token) {

      router.replace("/login");

      return;

    }

    setAuthorized(true);

    setCheckingAuth(false);

  }, [router]);

  if (checkingAuth) {

    return (

      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "22px",
          fontWeight: "600"
        }}
      >

        Loading Enterprise RAG...

      </div>

    );

  }

  if (!authorized) {

    return null;

  }

  return (

    <>

      <Navbar />

      <main className="home-page">

        <section className="dashboard-section">

          <DashboardCards />

        </section>

        <section

          className="container"

          style={{

            display: "grid",

            gridTemplateColumns: "320px 1fr",

            gap: "20px",

            padding: "20px",

            minHeight: "calc(100vh - 180px)"

          }}

        >

          <Sidebar />

          <ChatBox />

        </section>

      </main>

    </>

  );

}