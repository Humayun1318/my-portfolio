import { DesktopNav } from "@/components/desktop-nav";
import { CvViewerModal } from "@/components/home/leftPart/cvViewerModal/CvViewerModal";
import SocialMediaLink from "@/components/home/leftPart/socialMediaLink/SocialMediaLink";
import { MobileNav } from "@/components/mobile-nav";
import { ActiveSectionProvider } from "@/context/active-section";
import { HashTitleHandler } from "@/components/hash-title-handler";
import { Suspense } from "react";
import RootLoading from "@/components/RootLoading";
import Image from "next/image";
import profile from "@/assets/cover.png";
import profile2 from "@/assets/up.png";

const HomePageLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Suspense fallback={<RootLoading />}>
        <ActiveSectionProvider>
          <HashTitleHandler />
          <div className="relative">
            {/* mobile nav */}
            <header className="md:hidden">
              <div className="flex h-full flex-col gap-8 space-y-4">
                <div className="flex h-[50%] flex-col justify-around">
                  <MobileNav />
                </div>
              </div>
            </header>
            {/* Desktop Navigation */}
            <aside className="fixed hidden h-screen w-[40%] p-8 md:block">
              <div className="flex h-full flex-col gap-8 space-y-4">
                {/* <BackgroundLines className=""> */}
                <div className="flex flex-col justify-center">
                  <div className="relative w-full h-[180px]">
                    <div className="relative w-full overflow-hidden">
                      <Image
                        src={profile}
                        priority
                        className="w-full object-cover rounded-2xl"
                        alt="Humayun Kabir"
                        style={{ background: "transparent" }}
                      />
                    </div>
                    <div className="absolute rounded-l-2xl h-full w-[33%] left-0 top-1/2 z-10 -translate-y-1/2 overflow-hidden bg-white/90 shadow-xl dark:border-slate-900 dark:bg-slate-950/90">
                      <Image
                        src={profile2}
            
                        alt="Humayun Kabir portrait"
                        
                        className="object-cover"
                        priority
                        style={{ background: "transparent" }}
                      />
                    </div>
                  </div>
                  <h1 className="mt-4 text-3xl font-bold"> I&apos;m Humayun Kabir</h1>
                  <p className="mt-2 text-lg">Full-Stack Web Developer</p>
                  <p className="mt-2 text-lg">
                    I build accessible, pixel-perfect digital experiences for the web.
                  </p>
                  {/* resume viewer modal */}
                  <div className="mt-4">
                    <CvViewerModal></CvViewerModal>
                  </div>
                </div>
                <div className="flex flex-col justify-around">
                  <DesktopNav />
                  {/* social media link */}
                  <div className="flex items-center justify-center">
                    <SocialMediaLink></SocialMediaLink>
                  </div>
                </div>
                {/* </BackgroundLines> */}
              </div>
            </aside>
            {/* Main Content */}
            {/* <BackgroundBeamsWithCollision> */}
            <main className="w-full md:ml-[40%] md:w-[60%]">
              <div className="space-y-8 py-2 md:py-6">{children}</div>
            </main>
            {/* </BackgroundBeamsWithCollision> */}
          </div>
        </ActiveSectionProvider>
      </Suspense>
    </>
  );
};

export default HomePageLayout;
