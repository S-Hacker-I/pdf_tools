import { FaFeatherAlt } from 'react-icons/fa';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-base-100/80 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto px-4">
        <div className="navbar">
          <div className="navbar-start">
            <a className="btn btn-ghost text-xl">
              <FaFeatherAlt />
              PDF Tools
            </a>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">
              <li><a>Features</a></li>
              <li><a>Pricing</a></li>
              <li><a>About</a></li>
            </ul>
          </div>
          <div className="navbar-end">
            <a className="btn btn-primary">Get Started</a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;