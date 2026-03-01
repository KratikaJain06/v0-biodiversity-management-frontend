import Link from 'next/link'
import { Leaf } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border/10 bg-muted/30 dark:bg-muted/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-gradient-to-br from-cyan-400 to-emerald-400 rounded-lg">
                <Leaf className="w-5 h-5 text-slate-900" />
              </div>
              <span className="font-bold gradient-text">BioDiversity</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Exploring and protecting global biodiversity
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-muted-foreground hover:text-foreground smooth-transition">Home</Link></li>
              <li><Link href="/animals" className="text-muted-foreground hover:text-foreground smooth-transition">Animals</Link></li>
              <li><Link href="/analytics" className="text-muted-foreground hover:text-foreground smooth-transition">Analytics</Link></li>
              <li><Link href="/hotspots" className="text-muted-foreground hover:text-foreground smooth-transition">Hotspots</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-foreground smooth-transition">Documentation</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground smooth-transition">API Reference</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground smooth-transition">Blog</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground smooth-transition">Contact</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-foreground smooth-transition">Privacy Policy</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground smooth-transition">Terms of Service</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground smooth-transition">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border/10 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>&copy; {currentYear} Global Biodiversity Platform. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-foreground smooth-transition">Twitter</a>
              <a href="#" className="hover:text-foreground smooth-transition">GitHub</a>
              <a href="#" className="hover:text-foreground smooth-transition">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
