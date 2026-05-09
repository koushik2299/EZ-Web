import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Phone, CheckCircle2, Sparkles, Building2, Home, Zap } from "lucide-react";
import { Link } from "wouter";

export default function Services() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="container flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-2">
            <img src="/bisos-logo-authentic.png" alt="BISOS Cleaning" className="w-10 h-10" />
            <h1 className="text-xl font-bold text-gray-900">BISOS Cleaning</h1>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-700 hover:text-primary font-medium">Home</Link>
            <Link href="/services" className="text-gray-700 hover:text-primary font-medium">Services</Link>
            <Link href="/about" className="text-gray-700 hover:text-primary font-medium">About</Link>
            <Link href="/testimonials" className="text-gray-700 hover:text-primary font-medium">Testimonials</Link>
          </nav>
          <a href="tel:240-981-3709" className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:opacity-90 transition font-medium">
            <Phone className="w-4 h-4" />
            <span className="hidden sm:inline">240-981-3709</span>
          </a>
        </div>
      </header>

      {/* Page Header */}
      <section className="bg-gradient-to-br from-primary/10 to-primary/5 py-12 md:py-16">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl">
            Comprehensive cleaning solutions tailored to meet your specific needs, whether residential or commercial.
          </p>
        </div>
      </section>

      {/* Residential Services */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Home className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Residential Cleaning</h3>
          </div>
          <p className="text-lg text-gray-600 mb-12 max-w-3xl">
            We understand that your home is your sanctuary. Our residential cleaning services are designed to keep your living spaces clean, healthy, and welcoming for you and your family.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Regular Cleaning */}
            <Card className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-6 h-6 text-primary" />
                <h4 className="text-2xl font-bold text-gray-900">Regular Cleaning</h4>
              </div>
              <p className="text-gray-600 mb-6">
                Weekly or bi-weekly maintenance cleaning to keep your home consistently fresh and tidy.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Dusting and vacuuming</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Kitchen and bathroom cleaning</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Floor cleaning and mopping</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Trash removal</span>
                </li>
              </ul>
            </Card>

            {/* Deep Cleaning */}
            <Card className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-6 h-6 text-primary" />
                <h4 className="text-2xl font-bold text-gray-900">Deep Cleaning</h4>
              </div>
              <p className="text-gray-600 mb-6">
                Thorough, intensive cleaning for when your home needs extra attention and rejuvenation.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Baseboards and trim cleaning</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Appliance cleaning</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Carpet and upholstery cleaning</span>
                </li>
              </ul>
            </Card>

            {/* Move-In/Out */}
            <Card className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <Home className="w-6 h-6 text-primary" />
                <h4 className="text-2xl font-bold text-gray-900">Move-In/Move-Out</h4>
              </div>
              <p className="text-gray-600 mb-6">
                Complete cleaning services for transitions, ensuring your new or old home is pristine.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Pre-move-in preparation</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Post-move-out cleaning</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Deposit-ready cleaning</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Detailed inspection included</span>
                </li>
              </ul>
            </Card>

            {/* Specialty Services */}
            <Card className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-6 h-6 text-primary" />
                <h4 className="text-2xl font-bold text-gray-900">Specialty Services</h4>
              </div>
              <p className="text-gray-600 mb-6">
                Additional services to address specific cleaning needs and challenges.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Window cleaning</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Carpet cleaning</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Pressure washing</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Post-construction cleanup</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Commercial Services */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Building2 className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Commercial Cleaning</h3>
          </div>
          <p className="text-lg text-gray-600 mb-12 max-w-3xl">
            Professional cleaning services designed to maintain a clean, healthy, and productive work environment. We understand the demands of commercial spaces and deliver reliable, consistent results.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Office Cleaning */}
            <Card className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <Building2 className="w-6 h-6 text-primary" />
                <h4 className="text-2xl font-bold text-gray-900">Office Cleaning</h4>
              </div>
              <p className="text-gray-600 mb-6">
                Comprehensive office cleaning to create a professional and hygienic workspace.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Daily office cleaning</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Conference room sanitization</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Restroom maintenance</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Breakroom cleaning</span>
                </li>
              </ul>
            </Card>

            {/* Retail Cleaning */}
            <Card className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-6 h-6 text-primary" />
                <h4 className="text-2xl font-bold text-gray-900">Retail Cleaning</h4>
              </div>
              <p className="text-gray-600 mb-6">
                Keep your retail space inviting and spotless to enhance customer experience.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Store floor cleaning</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Display case cleaning</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Window and entrance cleaning</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Trash and recycling management</span>
                </li>
              </ul>
            </Card>

            {/* Janitorial Services */}
            <Card className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-6 h-6 text-primary" />
                <h4 className="text-2xl font-bold text-gray-900">Janitorial Services</h4>
              </div>
              <p className="text-gray-600 mb-6">
                Ongoing maintenance and cleaning for facilities of any size.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Daily/weekly schedules</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Floor care and maintenance</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Carpet and upholstery care</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Customized cleaning plans</span>
                </li>
              </ul>
            </Card>

            {/* Post-Construction */}
            <Card className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <Building2 className="w-6 h-6 text-primary" />
                <h4 className="text-2xl font-bold text-gray-900">Post-Construction</h4>
              </div>
              <p className="text-gray-600 mb-6">
                Complete cleanup after construction or renovation projects.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Debris removal</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Dust and particle removal</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Final touch cleaning</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Move-in ready preparation</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary text-white">
        <div className="container text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-6">Need a Custom Cleaning Plan?</h3>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your specific cleaning needs and receive a personalized quote.
          </p>
          <Link href="/estimate">
            <Button className="bg-white text-primary hover:bg-gray-100 px-8 py-6 text-lg font-semibold">
              Request Free Estimate
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-white font-bold mb-4">BISOS Cleaning</h4>
              <p className="text-sm">Licensed and insured cleaning services for residential and commercial properties.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/services" className="hover:text-white">Residential</Link></li>
                <li><Link href="/services" className="hover:text-white">Commercial</Link></li>
                <li><Link href="/services" className="hover:text-white">Deep Cleaning</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about" className="hover:text-white">About Us</Link></li>
                <li><Link href="/testimonials" className="hover:text-white">Testimonials</Link></li>
                <li><Link href="/estimate" className="hover:text-white">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <a href="tel:240-981-3709" className="hover:text-white">240-981-3709</a>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-4 h-4">✉</span>
                  <a href="mailto:bisoscleaningllc@gmail.com" className="hover:text-white">bisoscleaningllc@gmail.com</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2025 BISOS Cleaning Services LLC. All rights reserved. Licensed & Insured.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
