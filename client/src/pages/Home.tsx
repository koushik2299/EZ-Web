import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Phone, MapPin, Award, CheckCircle2, Sparkles, Building2, Star, ShieldCheck, Clock, ThumbsUp, Leaf, Users } from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect } from "react";

export default function Home() {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "Homeowner",
      text: "BISOS Cleaning has been amazing! They're professional, punctual, and thorough. My home has never looked better. Highly recommended!",
      rating: 5,
    },
    {
      name: "James Rodriguez",
      role: "Office Manager",
      text: "We switched to BISOS for our office cleaning and couldn't be happier. The team is reliable and our workspace is always immaculate.",
      rating: 5,
    },
    {
      name: "Maria Garcia",
      role: "Homeowner",
      text: "Elizabeth and her team did an incredible deep clean of our home. They were respectful, efficient, and the attention to detail was outstanding.",
      rating: 5,
    },
    {
      name: "David Chen",
      role: "Business Owner",
      text: "Professional, licensed, and insured. That's what you get with BISOS. They handle our retail space cleaning and we trust them completely.",
      rating: 5,
    },
    {
      name: "Jennifer Walsh",
      role: "Homeowner",
      text: "After our move, BISOS did our move-in cleaning. The home was spotless and ready for us to settle in. Great service!",
      rating: 5,
    },
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <img src="/bisos-logo-authentic.png" alt="BISOS Cleaning" className="w-10 h-10" />
            <h1 className="text-xl font-bold text-gray-900">BISOS Cleaning</h1>
          </div>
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

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 to-primary/5 py-16 md:py-24">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
                <Award className="w-4 h-4" />
                <span className="text-sm font-semibold">Licensed & Insured</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Professional Cleaning Services You Can Trust
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                BISOS Cleaning Services delivers exceptional residential and commercial cleaning solutions with meticulous attention to detail and customer satisfaction as our priority.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/estimate" className="w-full sm:w-auto">
                  <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg font-semibold w-full">
                    Get a Free Estimate
                  </Button>
                </Link>
                <a href="tel:240-981-3709" className="w-full sm:w-auto">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary/5 px-8 py-6 text-lg font-semibold w-full">
                    <Phone className="w-5 h-5 mr-2" />
                    Call Now
                  </Button>
                </a>
              </div>
            </div>
            <div className="rounded-2xl h-80 md:h-96 overflow-hidden shadow-lg">
              <img src="/hero-with-logo.jpg" alt="Professional Cleaning" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Results Gallery */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container">
          <div className="text-center mb-10">
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">Real Work. Real Results.</p>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900">See the Difference</h3>
          </div>
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent className="-ml-4">
              {[
                { src: "/before-after-kitchen.jpg", label: "Kitchen" },
                { src: "/before-after-bathroom.jpg", label: "Bathroom" },
                { src: "/before-after-living-room.jpg", label: "Living Room" },
                { src: "/before-after-office.jpg", label: "Office" },
              ].map(({ src, label }) => (
                <CarouselItem key={label} className="pl-4 md:basis-1/2">
                  <div className="overflow-hidden rounded-2xl shadow-md bg-white">
                    <img src={src} alt={`Before and after ${label}`} className="w-full h-64 object-cover" />
                    <div className="px-5 py-3 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="font-semibold text-gray-800">{label} — Before &amp; After</span>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <Award className="w-8 h-8 text-primary mx-auto mb-3" />
              <p className="font-semibold text-gray-900">Licensed</p>
              <p className="text-sm text-gray-600">Fully Licensed</p>
            </div>
            <div className="text-center">
              <CheckCircle2 className="w-8 h-8 text-primary mx-auto mb-3" />
              <p className="font-semibold text-gray-900">Insured</p>
              <p className="text-sm text-gray-600">Fully Insured</p>
            </div>
            <div className="text-center">
              <Sparkles className="w-8 h-8 text-primary mx-auto mb-3" />
              <p className="font-semibold text-gray-900">Professional</p>
              <p className="text-sm text-gray-600">Expert Team</p>
            </div>
            <div className="text-center">
              <MapPin className="w-8 h-8 text-primary mx-auto mb-3" />
              <p className="font-semibold text-gray-900">Local</p>
              <p className="text-sm text-gray-600">Serving Area</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive cleaning solutions tailored to meet the unique needs of residential and commercial clients.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Residential Card */}
            <Card className="p-8 hover:shadow-lg transition">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-7 h-7 text-primary" />
                </div>
                <h4 className="text-2xl font-bold text-gray-900">Residential Cleaning</h4>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                From regular maintenance to deep cleaning, we keep your home spotless and fresh. Our residential services include:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Regular house cleaning</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Deep cleaning services</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Move-in/move-out cleaning</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Window and carpet cleaning</span>
                </li>
              </ul>
              <Link href="/services">
                <Button variant="outline" className="w-full mt-6 border-primary text-primary hover:bg-primary/5">
                  Learn More
                </Button>
              </Link>
            </Card>

            {/* Commercial Card */}
            <Card className="p-8 hover:shadow-lg transition">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Building2 className="w-7 h-7 text-primary" />
                </div>
                <h4 className="text-2xl font-bold text-gray-900">Commercial Cleaning</h4>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Professional office and commercial space cleaning to maintain a clean, healthy work environment. Services include:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Office cleaning</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Retail space cleaning</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Post-construction cleaning</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Janitorial services</span>
                </li>
              </ul>
              <Link href="/services">
                <Button variant="outline" className="w-full mt-6 border-primary text-primary hover:bg-primary/5">
                  Learn More
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Why BISOS?</h3>
            <p className="text-gray-500 text-lg">No shortcuts. No excuses. Just clean.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex flex-col items-center text-center gap-3 p-6 rounded-2xl bg-gray-50">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-primary" />
              </div>
              <p className="font-bold text-gray-900 text-lg leading-tight">Licensed &amp; Insured</p>
              <p className="text-sm text-gray-500">You're covered. Always.</p>
            </div>
            <div className="flex flex-col items-center text-center gap-3 p-6 rounded-2xl bg-gray-50">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <p className="font-bold text-gray-900 text-lg leading-tight">Clients for Life</p>
              <p className="text-sm text-gray-500">Our clients stay for years. That's trust.</p>
            </div>
            <div className="flex flex-col items-center text-center gap-3 p-6 rounded-2xl bg-gray-50">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <ThumbsUp className="w-6 h-6 text-primary" />
              </div>
              <p className="font-bold text-gray-900 text-lg leading-tight">Satisfaction Guaranteed</p>
              <p className="text-sm text-gray-500">Not happy? We fix it, free.</p>
            </div>
            <div className="flex flex-col items-center text-center gap-3 p-6 rounded-2xl bg-gray-50">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Leaf className="w-6 h-6 text-primary" />
              </div>
              <p className="font-bold text-gray-900 text-lg leading-tight">Safe Products</p>
              <p className="text-sm text-gray-500">Kid &amp; pet friendly, always.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Our Story</p>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                Built from Hard Work.<br />Driven by Trust.
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                Elizabeth Salgado has spent over 20 years mastering the craft of professional cleaning. Five years ago she took everything she learned and built BISOS — her own company, on her own terms.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                That experience turned into hundreds of homes and businesses across the DMV that have trusted BISOS year after year. No shortcuts. No excuses. Just the kind of work that earns people for life.
              </p>
              <Link href="/about">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/5 font-semibold">
                  Read Our Full Story
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-8 shadow-md text-center">
                <div className="text-4xl font-bold text-primary mb-2">20+</div>
                <p className="text-gray-600 font-medium">Years of Experience</p>
              </div>
              <div className="bg-white rounded-2xl p-8 shadow-md text-center">
                <div className="text-4xl font-bold text-primary mb-2">5</div>
                <p className="text-gray-600 font-medium">Years Running BISOS</p>
              </div>
              <div className="bg-primary rounded-2xl p-8 text-white text-center col-span-2">
                <p className="text-lg font-semibold leading-snug italic">
                  "Most of our clients started with one cleaning and never looked for anyone else."
                </p>
                <p className="mt-3 text-white/70 text-sm font-medium">— Elizabeth Salgado, Founder</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Rating Stats */}
            <div className="space-y-8">
              <div>
                <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Trusted by Hundreds of Happy Customers</h3>
                <p className="text-lg text-gray-600">See why our clients love BISOS Cleaning Services</p>
              </div>
              
              <div className="space-y-6">
                {/* Average Rating */}
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="text-5xl font-bold text-primary">5.0</div>
                    <div>
                      <div className="flex gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                        ))}
                      </div>
                      <p className="text-sm text-gray-600 font-semibold">Average Rating</p>
                    </div>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-4 shadow-md text-center">
                    <div className="text-3xl font-bold text-primary mb-1">500+</div>
                    <p className="text-sm text-gray-600 font-medium">Happy Customers</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-md text-center">
                    <div className="text-3xl font-bold text-primary mb-1">100%</div>
                    <p className="text-sm text-gray-600 font-medium">Satisfaction</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Scrolling Testimonial */}
            <div className="relative">
              <Card className="p-8 md:p-10 min-h-80 flex flex-col justify-between bg-white shadow-lg">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-lg text-gray-700 mb-6 leading-relaxed flex-grow">
                  "{testimonials[currentTestimonial].text}"
                </p>

                {/* Customer Info */}
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-bold text-gray-900 text-lg">{testimonials[currentTestimonial].name}</p>
                  <p className="text-sm text-gray-600">{testimonials[currentTestimonial].role}</p>
                </div>
              </Card>

              {/* Carousel Indicators */}
              <div className="flex gap-2 justify-center mt-6">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentTestimonial
                        ? "bg-primary w-8"
                        : "bg-gray-300 hover:bg-gray-400"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="bg-gray-900 text-white">
        <div className="container py-16 md:py-20">
          <div className="grid md:grid-cols-5 gap-8 items-start">
            <div className="md:col-span-1">
              <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">Coverage</p>
              <h3 className="text-2xl md:text-3xl font-bold leading-tight">Serving DMV &amp; Washington DC Area</h3>
            </div>
            <div className="md:col-span-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-3">
              {[
                "Gaithersburg","Germantown","Rockville","Bethesda",
                "Silver Spring","Potomac","North Bethesda","Chevy Chase",
                "Kensington","Wheaton","Olney","Damascus",
                "Clarksburg","Frederick","Laurel","College Park",
                "Greenbelt","Bowie","Washington DC","Arlington VA",
                "Alexandria VA","McLean VA","Reston VA","Herndon VA",
              ].map(loc => (
                <div key={loc} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-primary" />
                  <span className="text-sm font-medium text-gray-300">{loc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary text-white">
        <div className="container text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-6">Ready for a Spotless Space?</h3>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Contact us today for a free, no-obligation estimate. We're here to make your space shine.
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
