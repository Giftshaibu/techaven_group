import paths from "@/data/icons.json";
// Solar by 480 Design (CC BY 4.0). Only locally generated SVG paths are used.
type IconProps = { size?: number; className?: string };
export function SymbolIcon({
  name,
  size = 20,
  className,
}: { name: keyof typeof paths } & IconProps) {
  return (
    <svg
      width={size}
      height={size}
      className={className}
      viewBox="0 0 24 24"
      aria-hidden
      dangerouslySetInnerHTML={{ __html: paths[name] }}
    />
  );
}
export const XIcon = (props: IconProps) => (
  <SymbolIcon name="Close" {...props} />
);
export const ArrowUpRight = (props: IconProps) => (
  <SymbolIcon name="ArrowUpRight" {...props} />
);
export const Users = (props: IconProps) => (
  <SymbolIcon name="Users" {...props} />
);
export const Boxes = (props: IconProps) => (
  <SymbolIcon name="Boxes" {...props} />
);
export const CalendarDays = (props: IconProps) => (
  <SymbolIcon name="CalendarDays" {...props} />
);
