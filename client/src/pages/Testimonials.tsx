import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Phone, Star, Sparkles } from "lucide-react";
import { Link } from "wouter";

export default function Testimonials() {
  const beforeAfterGallery = [
    {
      image: "/before-after-living-room.jpg",
      title: "Living Room Transformation",
      description: "Complete deep clean and organization of a family living room"
    },
    {
      image: "/before-after-office.jpg",
      title: "Professional Office Cleaning",
      description: "Corporate office space cleaned and organized for productivity"
    },
    {
      image: "/before-after-kitchen.jpg",
      title: "Kitchen Deep Clean",
      description: "Sparkling clean kitchen with sanitized surfaces and appliances"
    },
    {
      image: "/before-after-bathroom.jpg",
      title: "Bathroom Refresh",
      description: "Pristine bathroom with gleaming fixtures and tiles"
    }
  ];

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
    {
      name: "Robert Thompson",
      role: "Property Manager",
      text: "We manage multiple properties and BISOS handles the cleaning for all of them. Consistent quality and excellent communication.",
      rating: 5,
    },
  ];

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
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Customer Testimonials</h2>
          <p className="text-lg text-gray-600 max-w-2xl">
            Don't just take our word for it. See what our satisfied customers have to say about BISOS Cleaning Services.
          </p>
        </div>
      </section>

      {/* Before & After Gallery */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Before & After Gallery</h3>
            <p className="text-lg text-gray-600">See the transformations we've made for our clients</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {beforeAfterGallery.map((item, index) => (
              <Card key={index} className="overflow-hidden">
                <div className="h-80 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h4>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8 flex flex-col">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 flex-grow leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">500+</div>
              <p className="text-lg text-gray-600">Happy Customers</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">5.0★</div>
              <p className="text-lg text-gray-600">Average Rating</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">100%</div>
              <p className="text-lg text-gray-600">Satisfaction Guarantee</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary text-white">
        <div className="container text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-6">Join Our Satisfied Customers</h3>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Experience the BISOS Cleaning difference. Get your free estimate today and see why customers love us.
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
