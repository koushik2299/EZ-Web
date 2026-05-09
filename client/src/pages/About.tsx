import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Phone, Award, Heart, Zap, Users, CheckCircle2, Sparkles } from "lucide-react";
import { Link } from "wouter";

export default function About() {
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
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About BISOS Cleaning</h2>
          <p className="text-lg text-gray-600 max-w-2xl">
            Your trusted partner for professional, reliable cleaning services in the residential and commercial sectors.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Story</h3>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                Elizabeth Salgado has spent over 20 years in the cleaning industry — learning every standard, every detail, and every expectation a client could have. Five years ago, she took all of that and built BISOS Cleaning: her own company, built her way.
              </p>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                As an immigrant entrepreneur, she started with nothing but a relentless work ethic and a belief that doing things right — every single time — was enough. What followed was a growing team, hundreds of loyal clients across the DMV, and referrals that speak louder than any ad.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                That's not marketing. That's what happens when you never cut corners.
              </p>
              <blockquote className="border-l-4 border-primary pl-6 py-2">
                <p className="text-xl font-semibold text-gray-800 italic leading-snug">
                  "I started BISOS because I believed hard work and honesty were enough. They were."
                </p>
                <footer className="mt-3 text-primary font-semibold text-sm">— Elizabeth Salgado, Owner &amp; Founder</footer>
              </blockquote>
            </div>
            <div className="bg-primary/20 rounded-2xl h-80 md:h-96 flex items-center justify-center">
              <div className="text-center">
                <Users className="w-24 h-24 text-primary/40 mx-auto mb-4" />
                <p className="text-gray-500 font-medium">Our Professional Team</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These principles guide everything we do and shape our commitment to you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Excellence</h4>
              <p className="text-gray-600">
                We maintain the highest standards of quality in every cleaning project, paying meticulous attention to detail and ensuring complete customer satisfaction.
              </p>
            </Card>

            <Card className="p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Reliability</h4>
              <p className="text-gray-600">
                You can count on us to show up on time, deliver consistent results, and treat your space with the respect and care it deserves.
              </p>
            </Card>

            <Card className="p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Professionalism</h4>
              <p className="text-gray-600">
                Our licensed and insured team brings expertise, integrity, and a professional approach to every job, big or small.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose BISOS Cleaning?</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Here's what sets us apart from the competition.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <CheckCircle2 className="w-6 h-6 text-primary mt-1" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Licensed & Insured</h4>
                <p className="text-gray-600">
                  Full licensing and insurance coverage for your peace of mind and protection.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <CheckCircle2 className="w-6 h-6 text-primary mt-1" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Professional Team</h4>
                <p className="text-gray-600">
                  Trained, experienced cleaners who take pride in their work and customer service.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <CheckCircle2 className="w-6 h-6 text-primary mt-1" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Customized Solutions</h4>
                <p className="text-gray-600">
                  We tailor our services to meet your specific needs and budget requirements.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <CheckCircle2 className="w-6 h-6 text-primary mt-1" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Eco-Friendly Options</h4>
                <p className="text-gray-600">
                  We offer environmentally responsible cleaning products and practices.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <CheckCircle2 className="w-6 h-6 text-primary mt-1" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Flexible Scheduling</h4>
                <p className="text-gray-600">
                  We work around your schedule with flexible appointment times and recurring services.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <CheckCircle2 className="w-6 h-6 text-primary mt-1" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Transparent Pricing</h4>
                <p className="text-gray-600">
                  No hidden fees, just honest pricing and free estimates for all projects.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Leadership</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Meet the person behind BISOS Cleaning Services.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <Card className="p-8 text-center">
              <div className="w-24 h-24 bg-primary/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Users className="w-12 h-12 text-primary" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-2">Elizabeth Salgado</h4>
              <p className="text-lg text-primary font-semibold mb-4">Owner & Founder</p>
              <p className="text-gray-600 leading-relaxed">
                With 20+ years in the industry and 5 years building BISOS from the ground up, Elizabeth leads every job with the same standard she started with: show up, do it right, and treat every client's space like it's your own. Her clients have followed her for years — and that says everything.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary text-white">
        <div className="container text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-6">Ready to Experience the BISOS Difference?</h3>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Contact us today to schedule your free estimate and discover why customers trust BISOS Cleaning Services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/estimate">
              <Button className="bg-white text-primary hover:bg-gray-100 px-8 py-6 text-lg font-semibold w-full sm:w-auto">
                Get Free Estimate
              </Button>
            </Link>
            <a href="tel:240-981-3709">
              <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-semibold w-full sm:w-auto">
                <Phone className="w-5 h-5 mr-2" />
                240-981-3709
              </Button>
            </a>
          </div>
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
