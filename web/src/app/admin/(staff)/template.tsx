// A template re-mounts on every navigation (a layout does not), so each page
// fades in when you move between sections of the portal.
export default function StaffTemplate({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
