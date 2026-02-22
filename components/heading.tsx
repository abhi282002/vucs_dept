import { cn } from '@/lib/utils';
import React from 'react';

const Heading = ({
  children,
  className,
  as,
}: {
  children: React.ReactNode;
  className?: string;
  as?: 'h1' | 'h2';
}) => {
  const Tag = as || 'h1';
  return (
    <Tag
      className={cn('text-3xl md:text-4xl lg:text-5xl font-bold', className)}
    >
      {children}
    </Tag>
  );
};

export default Heading;
