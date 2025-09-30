import { Clock, Plus, Pencil, Trash2, Upload, ArrowRight, History } from 'lucide-react';
import { Button } from '../ui/button';

interface ActivityItem {
  id: string;
  type: 'create' | 'update' | 'delete' | 'publish';
  user: {
    name: string;
    avatar?: string;
  };
  item: {
    name: string;
    type: string;
  };
  timestamp: string;
}

interface RecentActivityProps {
  activities: ActivityItem[];
  onViewAll?: () => void;
}

export function RecentActivity({ activities, onViewAll }: RecentActivityProps) {
  const getActivityIcon = (type: ActivityItem['type']) => {
    switch (type) {
      case 'create':
        return (
          <div className="p-1.5 rounded-full bg-success/10 text-success flex items-center justify-center w-6 h-6">
            <Plus size={13} strokeWidth={2.5} />
          </div>
        );
      case 'update':
        return (
          <div className="p-1.5 rounded-full bg-primary-light text-primary flex items-center justify-center w-6 h-6">
            <Pencil size={13} strokeWidth={2.5} />
          </div>
        );
      case 'delete':
        return (
          <div className="p-1.5 rounded-full bg-danger/10 text-danger flex items-center justify-center w-6 h-6">
            <Trash2 size={13} strokeWidth={2.5} />
          </div>
        );
      case 'publish':
        return (
          <div className="p-1.5 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center w-6 h-6">
            <Upload size={13} strokeWidth={2.5} />
          </div>
        );
      default:
        return null;
    }
  };
  
  const getActivityText = (activity: ActivityItem) => {
    switch (activity.type) {
      case 'create':
        return (
          <>
            created <span className="font-medium text-success">{activity.item.type}</span>{' '}
            <span className="font-medium text-neutral-800">"{activity.item.name}"</span>
          </>
        );
      case 'update':
        return (
          <>
            updated <span className="font-medium text-primary">{activity.item.type}</span>{' '}
            <span className="font-medium text-neutral-800">"{activity.item.name}"</span>
          </>
        );
      case 'delete':
        return (
          <>
            deleted <span className="font-medium text-danger">{activity.item.type}</span>{' '}
            <span className="font-medium text-neutral-800">"{activity.item.name}"</span>
          </>
        );
      case 'publish':
        return (
          <>
            published <span className="font-medium text-purple-600">{activity.item.type}</span>{' '}
            <span className="font-medium text-neutral-800">"{activity.item.name}"</span>
          </>
        );
      default:
        return '';
    }
  };
  
  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const activityTime = new Date(timestamp);
    const diffMs = now.getTime() - activityTime.getTime();
    const diffMins = Math.round(diffMs / 60000);
    
    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins} min ago`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} hr ago`;
    
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return 'yesterday';
    return `${diffDays} days ago`;
  };
  
  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium text-neutral-800 flex items-center">
          <History className="mr-2 text-primary" size={18} />
          Recent Activity
        </h2>
        {onViewAll && (
          <Button 
            onClick={onViewAll}
            variant="ghost"
            className="flex items-center h-8 px-2 text-xs"
            size="sm"
          >
            View all
            <ArrowRight size={12} className="ml-1" />
          </Button>
        )}
      </div>
      
      {/* Activity Timeline */}
      <div>
        {activities.length > 0 ? (
          <div>
            {activities.map((activity, index) => (
              <div key={activity.id} className={`relative ${index !== activities.length - 1 ? 'pb-5' : ''}`}>
                {/* Timeline connector */}
                {index !== activities.length - 1 && (
                  <div className="absolute left-4 top-8 bottom-0 w-0.5 bg-neutral-200 z-0"></div>
                )}
                
                {/* Activity item */}
                <div className="flex items-start relative z-10">
                  {/* User avatar */}
                  <div className="flex-shrink-0 mr-3">
                    {activity.user.avatar ? (
                      <img
                        src={activity.user.avatar}
                        alt={activity.user.name}
                        className="h-8 w-8 rounded-full border border-white shadow-sm"
                      />
                    ) : (
                      <div className="h-8 w-8 bg-primary-light text-primary rounded-full flex items-center justify-center border border-white shadow-sm">
                        <span className="text-sm font-medium">
                          {activity.user.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  {/* Activity content */}
                  <div className="bg-white rounded-lg shadow-sm border border-neutral-200 p-2.5 flex-1 hover:shadow-md transition-all">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-neutral-800 text-sm">
                        {activity.user.name}
                      </p>
                      <div className="ml-2">
                        {getActivityIcon(activity.type)}
                      </div>
                    </div>
                    
                    <p className="text-sm text-neutral-600 mt-0.5">
                      {getActivityText(activity)}
                    </p>
                    
                    <div className="flex items-center mt-1.5">
                      <Clock size={12} className="text-neutral-400 mr-1" />
                      <p className="text-xs text-neutral-400">
                        {formatTimeAgo(activity.timestamp)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-neutral-50 border border-dashed border-neutral-200 rounded-lg p-6 text-center">
            <p className="text-neutral-500">No recent activity</p>
          </div>
        )}
      </div>
    </div>
  );
}
