import { Bell, Search, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ThemeToggle } from '@/components/ThemeToggle';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useState } from "react";
import { useNavigate } from "react-router-dom";







interface TopNavbarProps {
  title?: string;
}

export function TopNavbar({ title = 'Dashboard' }: TopNavbarProps) {
  const navigate = useNavigate();
const [search, setSearch] = useState("");
  const user: any = JSON.parse(
    localStorage.getItem("user") || "{}"
  );
  const handleSearch = (
  e: React.KeyboardEvent<HTMLInputElement>
) => {
  if (e.key !== "Enter") return;

  const value = search.toLowerCase();

  if (value.includes("resume"))
    navigate("/resume-analysis");

  else if (value.includes("mock"))
    navigate("/mock-interview");

  else if (value.includes("ai"))
    navigate("/ai-chat");

  else if (value.includes("aptitude"))
    navigate("/aptitude");

  else if (value.includes("job"))
    navigate("/job-finder");

  else if (value.includes("cgpa"))
    navigate("/cgpa-checker");

  else if (value.includes("attendance"))
    navigate("/attendance");

  else if (value.includes("profile"))
    navigate("/profile");
};
  return (
    <header className="h-16 border-b border-border bg-background/80 backdrop-blur-xl flex items-center justify-between px-6 sticky top-0 z-30">
      {/* Left - Title & Search */}
      <div className="flex items-center gap-6">
        <h1 className="text-xl font-display font-semibold">{title}</h1>
        <div className="hidden md:flex relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleSearch}
            className="w-64 pl-10 bg-secondary/50 border-border"
          />
        </div>
      </div>

      {/* Right - Actions */}
      <div className="flex items-center gap-3">
        <ThemeToggle />

        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-primary rounded-full" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-2 px-2">
              <div className="h-8 w-8 rounded-full bg-gradient-hero flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
              <span className="hidden sm:inline text-sm font-medium">{user?.name}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 bg-popover border-border">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Billing</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive">Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
