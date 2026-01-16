"use client";

// ----------------------------------------
// Imports
// ----------------------------------------
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

// prisma
import { UserRole } from "@/generated/prisma/browser";

// components (local)
import { ModeToggle } from "./mode-toggle";
import { ProfileDropdown } from "./profile-dropdown";

// components/ui
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";

// 3rd party
import { useSession } from "next-auth/react";
import { Menu } from "lucide-react";

// ----------------------------------------
// Types
// ----------------------------------------
type NavItem = {
  href: string;
  label: string;
};

type RoleNavbarProps = {
  image: string | null | undefined;
  role: UserRole | undefined;
};

// ----------------------------------------
// Navigation items
// ----------------------------------------
const JOB_SEEKER_NAV_ITEMS: NavItem[] = [
  {
    href: "/job-seeker/jobs?page=1",
    label: "Jobs",
  },
  {
    href: "/job-seeker/bookmarks",
    label: "Bookmarks",
  },
  {
    href: "/job-seeker/applications",
    label: "Applications",
  },
];

const EMPLOYER_NAV_ITEMS: NavItem[] = [
  {
    href: "/employer/jobs?page=1",
    label: "Posted Jobs",
  },
  // {
  //   href: "/employer/jobs/create",
  //   label: "Create",
  // },
];

const NAV_ITEMS_BY_ROLE: Record<UserRole, NavItem[]> = {
  [UserRole.JOB_SEEKER]: JOB_SEEKER_NAV_ITEMS,
  [UserRole.EMPLOYER]: EMPLOYER_NAV_ITEMS,
};

// ----------------------------------------
// Helper Components
// ----------------------------------------
function NavbarWrapper({ children }: { children: React.ReactNode }) {
  return (
    <header className="fixed z-30 top-0 left-0 right-0 w-full border-b h-16 flex items-center justify-center bg-background">
      <nav className="flex items-center justify-between w-full px-6">
        {children}
      </nav>
    </header>
  );
}

function BrandLogo() {
  return (
    <Link
      href="/"
      className="font-extrabold text-2xl text-brand hover:text-brand-hover transition-colors"
    >
      Careerly
    </Link>
  );
}

function VerticalSeparator() {
  return <span className="hidden md:flex h-5 border-r" aria-hidden="true" />;
}

function NavLinks({ items }: { items: NavItem[] }) {
  const path = usePathname();

  return (
    <div className="hidden md:flex items-center">
      {items.map(({ href, label }) => {
        const isActive = path === href.split("?")[0];

        return (
          <Button
            key={href}
            asChild
            variant="ghost"
            className={`${isActive ? "text-brand hover:text-brand" : ""} font-semibold!`}
          >
            <Link href={href}>
              <span>{label}</span>
            </Link>
          </Button>
        );
      })}
    </div>
  );
}

function NavActions({
  image,
  role,
  showProfile = true,
}: {
  image?: string | null;
  role?: UserRole;
  showProfile?: boolean;
}) {
  return (
    <div className="flex items-center gap-4">
      <ModeToggle />
      {showProfile && <ProfileDropdown image={image} role={role} />}
    </div>
  );
}

function LoadingNavbar() {
  return (
    <NavbarWrapper>
      <BrandLogo />

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton
              key={index}
              className="skeleton flex items-center gap-2 w-20 h-9"
            />
          ))}
        </div>
        <VerticalSeparator />
        <ModeToggle />
        <Skeleton className="skeleton h-8 w-8 rounded-full" />
      </div>
    </NavbarWrapper>
  );
}

function RoleBasedNavbar({
  image,
  role,
  navItems,
}: RoleNavbarProps & { navItems: NavItem[] }) {
  return (
    <NavbarWrapper>
      <div className="flex items-center">
        <SideMenu links={navItems} />
        <BrandLogo />
      </div>

      <div className="flex items-center gap-4">
        <NavLinks items={navItems} />
        <VerticalSeparator />
        <NavActions image={image} role={role} />
      </div>
    </NavbarWrapper>
  );
}

function UnauthenticatedNavbar() {
  return (
    <NavbarWrapper>
      <BrandLogo />

      <div className="flex items-center gap-4">
        <Button asChild variant="ghost">
          <Link href={`/job-seeker/jobs?page=1`}>
            <span>Jobs</span>
          </Link>
        </Button>
        <VerticalSeparator />
        <ModeToggle />
        <Button asChild variant="secondary">
          <Link href="/sign-in">Sign in</Link>
        </Button>
      </div>
    </NavbarWrapper>
  );
}

function AuthenticatedNavbar({ image }: { image: string | null | undefined }) {
  return (
    <NavbarWrapper>
      <BrandLogo />
      <NavActions image={image} />
    </NavbarWrapper>
  );
}

export function SideMenu({ links }: { links: NavItem[] }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="mr-3 md:hidden rounded-md"
          aria-label="Open navigation menu"
        >
          <Menu />
        </Button>
      </SheetTrigger>

      <SheetContent side="left" className="w-48 gap-0 p-0!">
        <SheetHeader className="p-0!">
          <SheetTitle className="text-brand text-2xl font-extrabold border-b h-16 p-4">
            Careerly
          </SheetTitle>
        </SheetHeader>

        <nav className="flex flex-col gap-1 mx-4 mt-4">
          {links.map(({ href, label }) => (
            <Button
              key={href}
              asChild
              variant="ghost"
              className="justify-start"
              onClick={() => setIsOpen(false)}
            >
              <Link href={href}>{label}</Link>
            </Button>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}

// ----------------------------------------
// Main component
// ----------------------------------------
export function Navbar() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const userId = session?.user?.id;
  const role = session?.user?.role as UserRole | undefined;
  const image = session?.user?.image;

  // ✅ Redirect effect (safe)
  useEffect(() => {
    if (status === "authenticated" && userId && !role) {
      router.push("/select-user-role");
    }
  }, [status, userId, role, router]);

  // Loading
  if (status === "loading") {
    return <LoadingNavbar />;
  }

  // Not logged in
  if (!userId) {
    return <UnauthenticatedNavbar />;
  }

  // Logged in but role missing (redirect in progress)
  if (!role) {
    return <AuthenticatedNavbar image={image} />;
  }

  // Role not supported
  if (!(role in NAV_ITEMS_BY_ROLE)) {
    return <AuthenticatedNavbar image={image} />;
  }

  // Normal role-based navbar
  return (
    <RoleBasedNavbar
      image={image}
      role={role}
      navItems={NAV_ITEMS_BY_ROLE[role]}
    />
  );
}
