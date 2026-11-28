import {
  Gauge,
  ArrowUpFromLine,
  Cylinder,
  RefreshCw,
  Droplets,
  ArrowUpToLine,
  SlidersHorizontal,
  type LucideIcon,
} from 'lucide-react';
import type { CategoryId } from '../../data/catalog/grundfos';

export const CATEGORY_ICONS: Record<CategoryId, LucideIcon> = {
  'pressure-boosting': Gauge,
  'water-transfer': ArrowUpFromLine,
  'pressure-tank': Cylinder,
  circulation: RefreshCw,
  drainer: Droplets,
  'lifting-station': ArrowUpToLine,
  'control-panel': SlidersHorizontal,
};
