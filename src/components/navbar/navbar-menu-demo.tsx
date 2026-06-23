"use client";
import { useState } from "react";
import { HoveredLink, Menu, MenuItem, ProductItem } from "@/components/ui/navbar-menu";
import { cn } from "@/lib/utils";
import { projects } from "@/lib/data/projects";
import { usePathname, useRouter } from "next/navigation";
import { pickByIndexes } from "@/utils";

export default function Navbar({ className }: { className?: string }) {
  const [active, setActive] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  const handleNavItem = (navItem: string) => {
    router.push(`/#${navItem}`);
  };

  const result = pickByIndexes(projects, [9, 5, 6, 7]);
  return (
    <div
      className={cn("fixed inset-x-0 top-4 z-30 mx-auto w-[20%] md:w-[32%] xl:w-[20%]", className)}
    >
      {/* Desktop Menu */}
      <div className={cn("", pathname === "/" ? "hidden md:block" : "")}>
        <Menu setActive={setActive}>
          <MenuItem setActive={setActive} active={active} item="Home">
            <div className="flex flex-col space-y-4 text-sm">
              <HoveredLink onClick={() => handleNavItem("about")}>About</HoveredLink>
              <HoveredLink onClick={() => handleNavItem("experience")}>Experience</HoveredLink>
              <HoveredLink onClick={() => handleNavItem("projects")}>Projects</HoveredLink>
              <HoveredLink onClick={() => handleNavItem("contact")}>Contact</HoveredLink>
            </div>
          </MenuItem>

          <MenuItem setActive={setActive} active={active} item="Selected Works" className="">
            <div className="grid grid-cols-1 gap-10 p-4 text-sm md:grid-cols-2">
              {result
                ?.reverse().map((p) => (
                  <ProductItem
                    key={p?.id}
                    id={p?.id}
                    title={p?.title}
                    src={p?.image}
                    description={p?.description}
                    fullstack={p?.backendUrl}
                  />
                ))}
            </div>
          </MenuItem>
        </Menu>
      </div>
    </div>
  );
}
