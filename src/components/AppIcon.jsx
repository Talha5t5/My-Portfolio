import {
  PhoneCall, Users, PartyPopper, ReceiptText, Store, TrendingUp,
  Megaphone, UtensilsCrossed, Flower2, MapPinned, Mic, Smartphone,
} from 'lucide-react';
import { appMeta } from '../data/site';

const icons = {
  PhoneCall, Users, PartyPopper, ReceiptText, Store, TrendingUp,
  Megaphone, UtensilsCrossed, Flower2, MapPinned, Mic,
};

// Launcher-style tile for one of the published apps.
export default function AppIcon({ title, size = 56, className = '' }) {
  const meta = appMeta[title];
  const Icon = (meta && icons[meta.icon]) || Smartphone;

  // Real Play Store icon when we have one.
  if (meta?.img) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={meta.img}
        alt=""
        width={size}
        height={size}
        loading="lazy"
        className={`shrink-0 bg-white object-cover ${className}`}
        style={{ width: size, height: size, borderRadius: size * 0.28, boxShadow: '0 1px 2px rgb(16 22 47 / 0.25)' }}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center text-white ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.28,
        background: meta ? meta.color : '#586080',
        boxShadow: 'inset 0 -3px 0 rgb(0 0 0 / 0.14), inset 0 1px 0 rgb(255 255 255 / 0.25)',
      }}
    >
      <Icon size={size * 0.48} strokeWidth={2} />
    </span>
  );
}
