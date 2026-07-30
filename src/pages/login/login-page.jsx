import { Card } from "../../shared/ui/card";
import { demoCredentials } from "../../shared/api/auth-api";
import { LoginForm } from "../../features/auth/ui/login-form";

export function LoginPage() {
  return (
    <div className="login-page">
      <section className="login-page__hero">
        <p className="eyebrow">Демо-проєкт CRM</p>
        <h1>React-додаток.</h1>
        <p>
          Ця CRM невелика, але в ній є основні сценарії: авторизація, list page,
          фільтри, пагінація та форми з валідацією.
        </p>

        <div className="hero-points">
          <div>
            <strong>Auth flow</strong>
            <span>Логін, локальна сесія, захищені роути та logout</span>
          </div>
          <div>
            <strong>Data table</strong>
            <span>Пошук, фільтри за статусом, пагінація</span>
          </div>
          <div>
            <strong>CRUD form</strong>
            <span>Валідація, edit mode, loading states та акуратний UX.</span>
          </div>
        </div>
      </section>

      <Card className="login-page__card">
        <div className="card-head">
          <h2>Демо-вхід</h2>
          <p>Використовуй тестові креди і одразу потрапиш у робочий простір.</p>
        </div>
        <div className="credentials-box">
          <samp>{demoCredentials.email}</samp>
          <samp>{demoCredentials.password}</samp>
        </div>
        <LoginForm />
      </Card>
    </div>
  );
}