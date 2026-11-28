import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-content container">
        <Link className="footer-brand" to="/" aria-label="RELIDRIVE home">
          <img src={logo} alt="RELIDRIVE" />
        </Link>
        <p className="footer-note">© {new Date().getFullYear()} RELIDRIVE. Your journey, made reliable.</p>
      </div>
    </footer>
  );
};

export default Footer;