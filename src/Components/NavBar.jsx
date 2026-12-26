
import "../CSS/style.css";

function Leaf() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 32 32"
      aria-hidden="true"
    >
      <path
        d="M16 30V17"
        stroke="#D4A94A"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M15 19C6 20 2 14 3 7c8-1 13 4 12 12z"
        fill="#A8D5C8"
      />
      <path
        d="M17 17c-1-9 4-15 13-14 1 8-4 14-13 14z"
        fill="#D4A94A"
      />
    </svg>
  );
}

export default function NavBar({
  user,
  cartCount = 0,
  onHome,
  onCartClick,
  onLoginClick,
  onDashboardClick,
  onLogout
}) {
  return (
    <header className="pl-nav">

      <button
        type="button"
        className="pl-logo"
        onClick={onHome}
      >
        <Leaf />
        planto.
      </button>

      <nav>
        <ul className="pl-links">
          <li>
            <button onClick={onHome}>
              Shop
            </button>
          </li>
        </ul>
      </nav>

      <div className="pl-actions">

        {user ? (
          <>
            <button
              type="button"
              className="pl-login"
              onClick={onDashboardClick}
            >
              Hi, {user.username || "Gardener"}
            </button>

            <button
              type="button"
              className="pl-login"
              onClick={onLogout}
            >
              Log out
            </button>
          </>
        ) : (
          <button
            type="button"
            className="pl-login"
            onClick={onLoginClick}
          >
            Log in
          </button>
        )}

        <button
          type="button"
          className="pl-basket"
          onClick={onCartClick}
        >
          🛒 Basket · {cartCount}
        </button>

      </div>
    </header>
  );
}
