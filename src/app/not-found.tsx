import Link from "next/link";
export default function NotFound() {
  return (
    <main className="wrap intro">
      <div className="tag">TECHAVEN GROUP / 404</div>
      <h1>Page not found</h1>
      <p>Check the address or explore our services.</p>
      <Link className="btn" href="/">
        Return home
      </Link>
    </main>
  );
}
