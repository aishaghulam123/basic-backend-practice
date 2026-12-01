// login, signup, forgot, reset ka common layout: rangeen panel + form
export default function AuthLayout({ title, tone, heading, text, children }) {
  return (
    <div className="container">
      <div className="auth">
        <aside className={`auth-aside tone-${tone}`}>
          <p className="auth-heading">{heading}</p>
          <p>{text}</p>
        </aside>

        <div className="auth-form">
          <h1>{title}</h1>
          {children}
        </div>
      </div>
    </div>
  );
}
