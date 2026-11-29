import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ChevronLeft, ChevronRight, ExternalLink, Users } from "lucide-react";
import { isAuthenticated } from "@/lib/auth";
import { getProfileStats, listProfilesPage } from "@/lib/profiles";
import { LogoutButton } from "@/components/logout-button";
import { ModeToggle } from "@/components/mode-toggle";
import { LinkedInIcon, XIcon } from "@/components/platform-icons";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { cn } from "cn";

export const instant = false;

const PAGE_SIZE = 10;

function parsePage(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw || !/^\d+$/.test(raw)) return 1;
  const parsed = Number(raw);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : 1;
}

function pageHref(page: number) {
  return page === 1 ? "/console" : `/console?page=${page}`;
}

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short"
  });
}

export default async function DashboardPage({
  searchParams
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  if (!(await isAuthenticated())) redirect("/console/login");

  const query = await searchParams;
  const requestedPage = parsePage(query.page);
  const [statsData, firstPage] = await Promise.all([
    getProfileStats(),
    listProfilesPage(requestedPage, PAGE_SIZE)
  ]);
  const currentPage = Math.min(requestedPage, firstPage.totalPages);
  const profilesPage =
    currentPage === requestedPage
      ? firstPage
      : await listProfilesPage(currentPage, PAGE_SIZE);
  const profiles = profilesPage.items;

  const stats: { label: string; value: number; icon: ReactNode }[] = [
    { label: "Users", value: statsData.users, icon: <Users className="size-4" /> },
    { label: "LinkedIn", value: statsData.linkedin, icon: <LinkedInIcon className="size-4" /> },
    {
      label: "X",
      value: statsData.x,
      icon: (
        <span className="inline-flex size-4 items-center justify-center border bg-white">
          <XIcon className="size-3" />
        </span>
      )
    },
    { label: "Both", value: statsData.both, icon: <Users className="size-4" /> }
  ];

  const rangeStart = profiles.length === 0 ? 0 : (profilesPage.page - 1) * PAGE_SIZE + 1;
  const rangeEnd = rangeStart === 0 ? 0 : rangeStart + profiles.length - 1;
  const showing =
    profilesPage.total === 0
      ? "No profiles"
      : `Showing ${rangeStart}–${rangeEnd} of ${profilesPage.total}`;

  return (
    <main className="retro-shell flex-1">
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span data-brand-logo className="relative block size-9 shrink-0">
              <Image
                src="/icon-light.svg"
                alt=""
                width={36}
                height={36}
                priority
                className="dark:hidden"
              />
              <Image
                src="/icon-dark.svg"
                alt=""
                width={36}
                height={36}
                priority
                className="hidden dark:block"
              />
            </span>
            <span>
              <span className="retro-title block text-lg">Veltrith</span>
              <span className="retro-muted block">Console</span>
            </span>
          </div>
          <h1 className="retro-title mt-4 text-3xl">Overview</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ModeToggle />
          <LogoutButton />
        </div>
      </div>

      <section id="overview" className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="retro-panel">
            <CardHeader>
              <CardTitle className="retro-muted flex items-center gap-2">
                {stat.icon}
                {stat.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </section>

      <Card id="profiles" className="retro-panel">
        <CardHeader>
          <CardTitle className="retro-title">Profiles</CardTitle>
          <p className="retro-muted">{showing}</p>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Platform</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Handle</TableHead>
                  <TableHead>Profile</TableHead>
                  <TableHead>User ID</TableHead>
                  <TableHead>Last seen</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {profiles.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-muted-foreground">
                      No profiles captured yet.
                    </TableCell>
                  </TableRow>
                ) : (
                  profiles.map((profile) => (
                    <TableRow key={profile.id}>
                      <TableCell>
                        <span className="inline-flex border px-2 py-1 text-xs uppercase tracking-widest">
                          {profile.platform}
                        </span>
                      </TableCell>
                      <TableCell>{profile.name || "-"}</TableCell>
                      <TableCell>{profile.handle || "-"}</TableCell>
                      <TableCell>
                        <a
                          href={profile.profileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${profile.name} profile on ${profile.platform}`}
                          className="inline-flex items-center gap-1 underline underline-offset-4"
                        >
                          Open
                          <ExternalLink className="size-3" />
                        </a>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{profile.id.slice(0, 12)}</TableCell>
                      <TableCell className="text-muted-foreground">{formatDate(profile.lastSeenAt)}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          <nav
            aria-label="Profile pagination"
            className="mt-4 flex flex-wrap items-center justify-between gap-2"
          >
            {profilesPage.page > 1 ? (
              <Link
                href={pageHref(profilesPage.page - 1)}
                scroll={false}
                className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-1")}
              >
                <ChevronLeft className="size-3.5" />
                Previous
              </Link>
            ) : (
              <span
                aria-disabled="true"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "pointer-events-none gap-1 opacity-50"
                )}
              >
                <ChevronLeft className="size-3.5" />
                Previous
              </span>
            )}

            <span className="retro-muted">
              Page {profilesPage.page} of {profilesPage.totalPages}
            </span>

            {profilesPage.page < profilesPage.totalPages ? (
              <Link
                href={pageHref(profilesPage.page + 1)}
                scroll={false}
                className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-1")}
              >
                Next
                <ChevronRight className="size-3.5" />
              </Link>
            ) : (
              <span
                aria-disabled="true"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "pointer-events-none gap-1 opacity-50"
                )}
              >
                Next
                <ChevronRight className="size-3.5" />
              </span>
            )}
          </nav>
        </CardContent>
      </Card>
    </main>
  );
}
