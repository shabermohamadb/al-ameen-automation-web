import {
  AlignJustify,
  PanelLeftOpen,
  ShieldCheck,
  Zap,
  Settings,
  Award,
  BadgeCheck,
  Handshake,
  Clock,
  Headphones,
  Lightbulb,
  Heart,
  Users,
  DoorOpen,
  KeyRound,
  Columns2,
} from 'lucide-react';
import { SolutionItem } from '../data/siteData';

export function SolutionIcon({
  iconKey,
  className = 'w-6 h-6',
  strokeWidth = 1.6,
}: {
  iconKey: SolutionItem['iconKey'];
  className?: string;
  strokeWidth?: number;
}) {
  switch (iconKey) {
    case 'shutter':
      return <AlignJustify className={className} strokeWidth={strokeWidth} />;
    case 'sliding':
      return <PanelLeftOpen className={className} strokeWidth={strokeWidth} />;
    case 'barrier':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="3" y="13" width="5" height="8" rx="1" />
          <path d="M5.5 13V10.5a1 1 0 0 1 1-1H7" />
          <path d="M8 12.5 21 7" />
          <path d="m11.5 11.1 1-1.1" />
          <path d="m15.5 9.4 1-1.1" />
          <path d="M2 21h20" />
        </svg>
      );
    case 'retractable':
      return <Columns2 className={className} strokeWidth={strokeWidth} />;
    case 'access':
      return <KeyRound className={className} strokeWidth={strokeWidth} />;
    case 'glass':
      return <DoorOpen className={className} strokeWidth={strokeWidth} />;
  }
}

export function FeatureIcon({
  iconKey,
  className = 'w-5 h-5',
}: {
  iconKey:
    | 'shield'
    | 'zap'
    | 'settings'
    | 'award'
    | 'badge'
    | 'handshake'
    | 'clock'
    | 'headphones'
    | 'lightbulb'
    | 'heart'
    | 'users';
  className?: string;
}) {
  const props = { className, strokeWidth: 1.75 };
  switch (iconKey) {
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'zap':
      return <Zap {...props} />;
    case 'settings':
      return <Settings {...props} />;
    case 'award':
      return <Award {...props} />;
    case 'badge':
      return <BadgeCheck {...props} />;
    case 'handshake':
      return <Handshake {...props} />;
    case 'clock':
      return <Clock {...props} />;
    case 'headphones':
      return <Headphones {...props} />;
    case 'lightbulb':
      return <Lightbulb {...props} />;
    case 'heart':
      return <Heart {...props} />;
    case 'users':
      return <Users {...props} />;
  }
}
