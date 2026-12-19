import {
  BadgeCheck,
  Briefcase,
  Building2,
  ClipboardCheck,
  CreditCard,
  FileText,
  Fingerprint,
  FlaskConical,
  Globe,
  GraduationCap,
  MapPin,
  Scale,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIcon as ServiceIconName } from "@/lib/services";
import { cn } from "@/lib/utils";

const iconMap: Record<ServiceIconName, LucideIcon> = {
  fingerprint: Fingerprint,
  briefcase: Briefcase,
  graduation: GraduationCap,
  mapPin: MapPin,
  scale: Scale,
  userCheck: UserCheck,
  fileText: FileText,
  building: Building2,
  badgeCheck: BadgeCheck,
  creditCard: CreditCard,
  globe: Globe,
  clipboardCheck: ClipboardCheck,
  flask: FlaskConical,
};

export function ServiceIcon({
  name,
  className,
}: {
  name: ServiceIconName;
  className?: string;
}) {
  const Icon = iconMap[name];
  return <Icon className={cn("size-5", className)} strokeWidth={1.9} />;
}
