"use client";

export default function Footer() {
  return (
    <footer className="border-t border-surface-light px-6 md:px-12 py-12 md:py-16 max-w-[1440px] mx-auto">
      <div className="grid md:grid-cols-4 gap-12 md:gap-8 mb-16">
        {/* Logo column */}
        <div className="md:col-span-1">
          <a href="#" className="text-text-primary text-2xl font-medium tracking-tight">
            DIALECT<span className="text-accent">.</span>
          </a>
          <p className="text-text-secondary text-sm mt-4 leading-relaxed max-w-xs">
            A digital production studio crafting immersive experiences through
            design, motion, and technology.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="font-mono text-text-secondary text-xs tracking-widest uppercase mb-6">
            Navigation
          </h4>
          <ul className="space-y-3">
            {["Home", "Work", "Services", "About", "Contact"].map((item) => (
              <li key={item}>
                <a
                  href={item === "Home" ? "#" : `#${item.toLowerCase()}`}
                  className="text-text-primary text-sm hover:text-accent transition-colors"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="font-mono text-text-secondary text-xs tracking-widest uppercase mb-6">
            Social
          </h4>
          <ul className="space-y-3">
            {["Twitter / X", "Instagram", "Dribbble", "LinkedIn", "GitHub"].map(
              (item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-text-primary text-sm hover:text-accent transition-colors"
                  >
                    {item}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-mono text-text-secondary text-xs tracking-widest uppercase mb-6">
            Contact
          </h4>
          <ul className="space-y-3">
            <li>
              <a
                href="mailto:hello@dialect.studio"
                className="text-text-primary text-sm hover:text-accent transition-colors"
              >
                hello@dialect.studio
              </a>
            </li>
            <li className="text-text-secondary text-sm">
              123 Design Street<br />
              New York, NY 10001
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-surface-light pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-text-secondary text-xs tracking-wider">
          &copy; {new Date().getFullYear()} DIALECT. All rights reserved.
        </p>
        <p className="font-mono text-text-secondary text-xs tracking-wider">
          Designed with precision &mdash; Built with passion
        </p>
      </div>
    </footer>
  );
}
