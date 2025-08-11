const Footer = () => {
  return (
    <footer className="footer p-10 bg-base-300 text-base-content flex justify-between">
      <div>
        <span className="footer-title">PDF Tools</span>
        <a className="link link-hover">Merge PDF</a>
        <a className="link link-hover">Split PDF</a>
        <a className="link link-hover">Compress PDF</a>
        <a className="link link-hover">Convert PDF</a>
      </div>
      <div>
        <span className="footer-title">Company</span>
        <a className="link link-hover">About us</a>
        <a className="link link-hover">Contact</a>
        <a className="link link-hover">Jobs</a>
      </div>
      <div>
        <span className="footer-title">Legal</span>
        <a className="link link-hover">Terms of use</a>
        <a className="link link-hover">Privacy policy</a>
        <a className="link link-hover">Cookie policy</a>
      </div>
    </footer>
  );
};

export default Footer;