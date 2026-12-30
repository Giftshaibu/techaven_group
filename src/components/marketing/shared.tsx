import { SymbolIcon } from "@/components/icons";
type Props = { children: React.ReactNode };
export function Section({ children }: Props) {
  return <section className="wrap">{children}</section>;
}
export function CardGrid({ children }: Props) {
  return <div className="cards">{children}</div>;
}
export function Headline({ children }: Props) {
  return <h1>{children}</h1>;
}
export function ContactLines() {
  return (
    <div className="ta-contact">
      <a href="https://wa.me/27605490381">
        <SymbolIcon name="Phone" />
        +27 60 549 0381
      </a>
      <a href="mailto:techaven.help@gmail.com">
        <SymbolIcon name="Mail" />
        techaven.help@gmail.com
      </a>
    </div>
  );
}
