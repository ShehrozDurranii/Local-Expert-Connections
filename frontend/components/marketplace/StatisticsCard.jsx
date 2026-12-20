import React from 'react';
import { CardContainer } from '@/components/layouts/CardContainer';

export function StatisticsCard({ title, value, icon: Icon }) {
  return (
    <CardContainer className="flex items-center justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-1">
          {title}
        </p>
        <h3 className="text-2xl sm:text-3xl font-bold text-text-primary">{value}</h3>
      </div>
      {Icon && (
        <div className="p-3 rounded-md bg-slate-100 text-text-secondary shrink-0">
          <Icon className="w-6 h-6" />
        </div>
      )}
    </CardContainer>
  );
}
