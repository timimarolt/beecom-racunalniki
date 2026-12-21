import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="status-box error-box">
      <h2>404 - Stran ne obstaja</h2>
      <p>Oprostite, stran, ki jo iščete, ni bila najdena ali je bila premaknjena.</p>
      <Link to="/" className="btn-podrobnosti">
        Nazaj na domačo stran
      </Link>
    </section>
  );
}

export default NotFound;