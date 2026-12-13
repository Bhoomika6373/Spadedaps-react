import { Link } from 'react-router-dom';

export default function NotFound() {
  return <p className="wish-empty">Page not found. <Link to="/home">Go home</Link></p>;
}
