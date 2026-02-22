'use client';

export default function Footer() {
  return (
    <footer className="bg-sidebar text-sidebar-foreground border-t border-sidebar-border py-8 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-semibold text-lg mb-3">About Department</h3>
            <p className="text-sidebar-foreground/70 text-sm">
              The Computer Science Department at Vidyasagar University is
              dedicated to fostering innovation and excellence in computing
              education.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm text-sidebar-foreground/70">
              <li>
                <a href="#" className="hover:text-sidebar-primary transition">
                  Faculty Directory
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-sidebar-primary transition">
                  Course Catalog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-sidebar-primary transition">
                  Admissions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-sidebar-primary transition">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Contact</h3>
            <p className="text-sidebar-foreground/70 text-sm">
              <strong>Email:</strong> cs@vidyasagar.edu
            </p>
            <p className="text-sidebar-foreground/70 text-sm">
              <strong>Phone:</strong> +91 (0) 12345-67890
            </p>
            <p className="text-sidebar-foreground/70 text-sm">
              <strong>Location:</strong> Vidyasagar University, India
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-sidebar-border/50 pt-6 text-center text-sm text-sidebar-foreground/60">
          <p>
            &copy; 2025 Computer Science Department, Vidyasagar University. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
