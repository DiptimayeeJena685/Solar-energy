export default function Badge({ children, tone = 'lime' }) {
  return <span className={`badge badge--${tone}`}>{children}</span>;
}
