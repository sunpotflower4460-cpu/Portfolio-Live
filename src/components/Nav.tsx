type NavItem = {
  href: string;
  label: string;
};

export function Nav({ items }: { items: NavItem[] }) {
  if (items.length === 0) return null;

  return (
    <nav className="nav" aria-label="セクション">
      <ul>
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
