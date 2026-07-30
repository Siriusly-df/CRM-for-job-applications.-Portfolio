import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../../app/providers/auth-provider"; 
import { Button } from "../../shared/ui/button"; 

export function AppShell({ children }) {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();

  const heading = pathname.includes("/new")
    ? "Створення відгуку"
    : pathname.includes("/edit")
      ? "Редагування відгуку"
      : "Відгуки";

  const description =
    pathname.includes("/applications") && !pathname.includes("/new") && !pathname.includes("/edit")
      ? "Стеж за вирвою співбесід, зростанням зарплати та нотатками щодо процесу в одному місці."
      : "";

  return (
    <div className="shell">
      <aside className="shell__sidebar">
        <div>
          <div className="brand-mark">OF</div>
          <div className="brand-copy">
            <strong>CRM</strong>
            <span>CRM для пошуку роботи</span>
          </div>
        </div>

        <nav className="shell__nav">
          <NavLink
            end
            className={({ isActive }) => `shell__nav-link ${isActive ? "is-active" : ""}`.trim()}
            to="/applications"
          >
            Відгуки
          </NavLink>
          <NavLink 
            className={({ isActive }) => `shell__nav-link ${isActive ? "is-active" : ""}`.trim()} 
            to="/applications/new"
          >
            Створити запис
          </NavLink>
        </nav>
      </aside>

      <div className="shell__content">
        <header className="shell__header">
          <div>
            <p className="eyebrow">React-демо</p>
            <h1>{heading}</h1>
            {description && <p>{description}</p>}
          </div>

          <div className="shell__header-actions">
            <div className="user-badge">
              <strong>{user?.name}</strong>
              <span>{user?.email}</span>
            </div>
            <Button variant="secondary" onClick={logout}>
              Вийти
            </Button>
          </div>
        </header>

        <main>{children}</main>
      </div>
    </div>
  );
}