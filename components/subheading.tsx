import { cn } from '@/lib/utils';
import React from 'react';

const SubHeading = ({
  children,
  className,
  as,
}: {
  children: React.ReactNode;
  className?: string;
  as?: 'h2' | 'h3' | 'h4' | 'h5' | 'p';
}) => {
  const Tag = as || 'h2';
  return (
    <Tag className={cn('text-xl md:text-2xl lg:text-3xl', className)}>
      {children}
    </Tag>
  );
};

export default SubHeading;
