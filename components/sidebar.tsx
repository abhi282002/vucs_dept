'use client';

import { X, BookOpen, Users, Code, User, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { ShimmeringText } from './ui/shadcn-io/shimmering-text';
import Image from 'next/image';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const [activeItem, setActiveItem] = useState('home');

  const menuItems = [
    { id: 'faculty', label: 'Faculty', icon: Users },
    { id: 'alumni', label: 'Alumni', icon: User },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'teachers', label: 'Teachers', icon: Code },
    { id: 'about', label: 'About', icon: Info },
  ];

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed lg:static inset-y-0 left-0 z-50 w-64 bg-sidebar text-sidebar-foreground transition-transform duration-300 flex flex-col',
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        )}
      >
        {/* Close button for mobile */}
        <div className="lg:hidden p-4 flex justify-end">
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-sidebar-foreground"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Logo/Brand */}
        <div className="px-6 py-8 border-b border-sidebar-border">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-20 h-15 rounded-lg bg-sidebar-primary flex items-center justify-center text-lg font-bold">
              <Image src="/logo/code.png" width={100} height={100} alt="Logo" className="object-cover w-full h-full" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient-x">
                VUCS
              </h1>

              <p className="text-xs text-sidebar-foreground/70">
                Computer Science
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-6 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveItem(item.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200',
                  activeItem === item.id
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground font-semibold'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent/20',
                )}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer Info */}
        <div className="px-6 py-4 border-t border-sidebar-border text-xs text-sidebar-foreground/60">
          <ShimmeringText
            text="Vidyasagar University"
            duration={2}
            wave={true}
            shimmeringColor="hsl(var(--primary))"
          />
          <p>Department of Computer Science</p>
        </div>
      </aside>
    </>
  );
}
