export default function Footer() {
  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto text-center">
        <div className="mb-4">
          <a href="#" className="text-sm text-gray-400 hover:text-cyan-400 transition-colors mx-3">
            Privacy Policy
          </a>
          <a href="#" className="text-sm text-gray-400 hover:text-cyan-400 transition-colors mx-3">
            Terms
          </a>
        </div>
        <p className="text-gray-500 text-sm mb-2">
          © {new Date().getFullYear()} Dipilato Automations Inc. All rights reserved.
        </p>
        <p className="text-gray-600 text-sm italic">
          Built with real automation and AI experts, one system at a time.
        </p>
      </div>
    </footer>
  );
}
