"use client";

import { useState, useEffect } from "react";
import PortalSidebar from "../components/PortalSidebar";
import BunnyTile from "../components/BunnyTile";
import ProjectList from "../components/ProjectList";
import GradientText from "../components/GradientText";

export default function PortalPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [userProjects, setProjects] = useState<any[] | null>(null);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => {
        setProjects(data.projects);
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    // Send stored utm_source to server after auth
    const utmSource = localStorage.getItem("utm_source");
    if (utmSource) {
      fetch("/api/user/utm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ utm_source: utmSource }),
      })
        .then(() => {
          localStorage.removeItem("utm_source");
        })
        .catch(() => {});
    }

    // Send stored referral code to server after auth
    const getCookie = (name: string) => {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2) return parts.pop()?.split(";").shift();
    };
    const referralCode = getCookie("referral_code");
    if (referralCode) {
      fetch("/api/user/referral", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ referral_code: decodeURIComponent(referralCode) }),
      })
        .then(() => {
          // Delete cookie after successful save
          document.cookie = "referral_code=; path=/; max-age=0";
        })
        .catch(() => {});
    }
  }, []);

  const contentOffset = isMobile ? "0px" : isSidebarOpen ? "clamp(360px, 28vw, 600px)" : "140px";

  return (
    <div className="font-sans min-h-screen relative" style={{ backgroundColor: "#C0DEFE" }}>
      <BunnyTile />
      <PortalSidebar onStateChange={setIsSidebarOpen} />

      <main
        className="relative z-10 transition-[margin-left] duration-300 p-4 md:p-8 lg:p-12 pt-16 md:pt-8 flex flex-col items-center"
        style={{
          marginLeft: contentOffset,
          marginRight: isMobile ? "0px" : "32px",
        }}
      >
        {/* Create Heading */}
        <div
          className="flex justify-center mb-6 md:mb-8 w-full transition-all duration-300"
          style={{ maxWidth: isSidebarOpen ? "960px" : "1120px" }}
        >
          <h1 className="text-[48px] md:text-[72px] leading-[60px] md:leading-[90px] text-center">
            <GradientText
              gradient="linear-gradient(180deg, #B7C1F2 0%, #89A8EF 100%)"
              strokeWidth="10px"
            >
              Create
            </GradientText>
          </h1>
        </div>

        <section
          className="w-full flex justify-center mt-6"
          style={{ maxWidth: isSidebarOpen ? "1060px" : "1220px" }}
        >
          <div className="flex flex-col md:flex-row w-full gap-4 md:gap-8">
            <div className="flex-1 w-full" style={{ minWidth: 0 }}>
              <div
                className="rounded-[24px] md:rounded-[30px] overflow-hidden"
                style={{
                  minHeight: isMobile ? "400px" : "588px",
                  background: "linear-gradient(180deg, #D9DAF8 0%, #FFF0FD 100%)",
                  boxShadow: "0px 4px 4px rgba(116,114,160,0.62)",
                }}
              >
                <div
                  className="flex items-center justify-between px-4 md:px-6"
                  style={{
                    height: isMobile ? "70px" : "96px",
                    background: "linear-gradient(180deg, #FFE5E8 0%, #EBC0CC 100%)",
                    boxShadow: "0px 2px 0px #c1c3e891",
                  }}
                >
                  {/* Left: Label "Your Projects" */}
                  <h2
                    style={{
                      fontSize: isMobile ? "18px" : "24px",
                      margin: 0,
                    }}
                  >
                    <GradientText
                      gradient="linear-gradient(180deg, #9A9EF7 0%, #6C6EA0 100%)"
                      strokeWidth="4px"
                    >
                      Your Projects
                    </GradientText>
                  </h2>
                </div>
                <div
                  className="overflow-y-auto"
                  style={{ maxHeight: isMobile ? "calc(100% - 70px)" : "calc(100% - 96px)" }}
                >
                  {userProjects === null ? (
                    <div className="flex items-center justify-center py-8">
                      <span
                        style={{ fontFamily: "'MADE Tommy Soft', sans-serif", color: "#6C6EA0" }}
                      >
                        Loading...
                      </span>
                    </div>
                  ) : (
                    <ProjectList projects={userProjects} />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
