import NavBar from '../components/molecules/NavBar'
import HeroSection from '../components/organisms/HeroSection'
import FeaturesGrid from '../components/organisms/FeaturesGrid'
import PricingSection from '../components/organisms/PricingSection'

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-slate-950">
            <NavBar />
            <HeroSection />
            <FeaturesGrid />
            <PricingSection />

            {/* Footer */}
            <footer className="border-t border-slate-800 bg-slate-900/50 py-12 px-4">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="font-bold text-slate-100 mb-4">Product</h3>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><a href="#" className="hover:text-slate-200">Features</a></li>
                            <li><a href="#" className="hover:text-slate-200">Pricing</a></li>
                            <li><a href="#" className="hover:text-slate-200">Changelog</a></li>
                            <li><a href="#" className="hover:text-slate-200">Roadmap</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-100 mb-4">Resources</h3>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><a href="#" className="hover:text-slate-200">Documentation</a></li>
                            <li><a href="#" className="hover:text-slate-200">API Reference</a></li>
                            <li><a href="#" className="hover:text-slate-200">Community</a></li>
                            <li><a href="#" className="hover:text-slate-200">Blog</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-100 mb-4">Company</h3>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><a href="#" className="hover:text-slate-200">About</a></li>
                            <li><a href="#" className="hover:text-slate-200">Careers</a></li>
                            <li><a href="#" className="hover:text-slate-200">Contact</a></li>
                            <li><a href="#" className="hover:text-slate-200">Press</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-100 mb-4">Stay Updated</h3>
                        <p className="text-sm text-slate-400 mb-4">Get the latest updates on new features and releases.</p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-primary-500"
                            />
                            <button className="px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-lg text-sm font-medium transition-colors">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
                    © 2026 DataPulse AI. All rights reserved.
                </div>
            </footer>
        </div>
    )
}