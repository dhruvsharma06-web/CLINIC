/** Re-mounts on every route change: gentle page-enter transition (CSS, reduced-motion safe). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
