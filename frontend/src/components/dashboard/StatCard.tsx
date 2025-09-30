import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  description?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color?: 'blue' | 'green' | 'purple' | 'amber' | 'red';
}

export function StatCard({ 
  title, 
  value, 
  icon, 
  description, 
  trend, 
  color = 'blue' 
}: StatCardProps) {
  // Define color variants
  const colorVariants = {
    blue: {
      iconBg: 'bg-primary-light',
      textColor: 'text-primary',
    },
    green: {
      iconBg: 'bg-success/10',
      textColor: 'text-success',
    },
    purple: {
      iconBg: 'bg-purple-100',
      textColor: 'text-purple-600',
    },
    amber: {
      iconBg: 'bg-warning/10',
      textColor: 'text-warning',
    },
    red: {
      iconBg: 'bg-danger/10',
      textColor: 'text-danger',
    },
  };

  const trendClasses = {
    positive: 'text-success',
    negative: 'text-danger',
  };

  const colorStyle = colorVariants[color];

  return (
    <div className="bg-white rounded-lg border border-neutral-200 shadow-sm hover:shadow-md transition-all p-5">
      <div className="flex justify-between items-start">
        <div className="flex flex-col">
          <h3 className="text-sm font-medium text-neutral-500">{title}</h3>
          <div className="mt-2 flex items-baseline">
            <span className="text-2xl font-semibold text-neutral-800">{value}</span>
            {trend && (
              <div className="ml-2 flex items-center">
                <span 
                  className={`flex items-center text-xs font-medium ${
                    trend.isPositive ? trendClasses.positive : trendClasses.negative
                  }`}
                >
                  {trend.isPositive ? (
                    <ArrowUpRight className="h-3 w-3 mr-0.5" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3 mr-0.5" />
                  )}
                  {Math.abs(trend.value)}%
                </span>
              </div>
            )}
          </div>
          {description && <p className="mt-1 text-xs text-neutral-400">{description}</p>}
        </div>
        <div className={`p-2.5 rounded-md ${colorStyle.iconBg} ${colorStyle.textColor}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
