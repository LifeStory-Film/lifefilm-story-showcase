'use client'

import { useState } from 'react'
import { AnimatedSection } from '../AnimatedSection'

interface FAQItem {
  id: number
  category: string
  question: string
  answer: string
}

export function FAQPage() {
  const [openItems, setOpenItems] = useState<number[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const faqItems: FAQItem[] = [
    // Pricing & Packages
    {
      id: 1,
      category: 'pricing',
      question: "How much does wedding videography cost?",
      answer: "Our combined photo + video packages range from $3,959 to $6,928, depending on coverage length, team size, and deliverables. The Essential package starts at $3,959 for 5 hours of coverage, while the Signature package at $6,928 includes 8 hours of coverage with two photographers and two videographers. Multi-day and destination weddings are quoted individually. For exact pricing based on your wedding date and specific needs, we recommend scheduling a consultation."
    },
    {
      id: 2,
      category: 'pricing',
      question: "What's included in each package?",
      answer: "Each package includes different levels of coverage and deliverables. All packages include professional editing, color correction, music licensing, and online delivery. Higher tier packages include longer coverage, multiple videographers, same-day highlights, ceremony edits, and premium add-ons like drone footage or extended documentary edits."
    },
    {
      id: 3,
      category: 'pricing',
      question: "Do you offer payment plans?",
      answer: "Yes! We offer flexible payment plans to make our services accessible. A 50% non-refundable deposit secures your date, with the remaining balance due 30 days before your wedding. We can also arrange custom payment schedules based on your needs."
    },
    {
      id: 4,
      category: 'pricing',
      question: "What's the difference between your packages?",
      answer: "The main differences are coverage duration, team size, and deliverables. The Essential package includes single-team coverage and core deliverables. The Signature package adds a second photographer and videographer, more comprehensive coverage, and additional edits. Multi-day and destination weddings are quoted individually with coverage across all events."
    },

    // Timeline & Process
    {
      id: 5,
      category: 'timeline',
      question: "How long does it take to receive our wedding film?",
      answer: "Delivery times vary by package. The Essential package is delivered within 6-8 weeks, while the Signature package is completed within 4-6 weeks due to priority processing. We also offer a 48-hour highlight reel for Signature and above to share with friends and family immediately after your wedding."
    },
    {
      id: 6,
      category: 'timeline',
      question: "When should we book our videographer?",
      answer: "We recommend booking 6-12 months in advance, especially for popular wedding dates and seasons. Our calendar fills up quickly, particularly for summer and fall weddings. Early booking also allows more time for planning and ensures you get your preferred package and any additional services."
    },
    {
      id: 7,
      category: 'timeline',
      question: "Do you attend our rehearsal?",
      answer: "Rehearsal coverage is available as an add-on for any package. We recommend rehearsal attendance for complex ceremonies, unique venues, or when you want additional coverage of pre-wedding events. This helps us understand the ceremony flow and capture better footage on your wedding day."
    },
    {
      id: 8,
      category: 'timeline',
      question: "What's your cancellation policy?",
      answer: "We understand that plans can change. If you need to postpone, we're happy to move your booking to a new date based on availability. The 50% deposit is non-refundable in all cases. If you cancel 2 months or more before your wedding day, any payments made beyond the deposit are refunded. Cancellations within 2 months of the wedding are non-refundable, because we turn away other couples to hold your date. We recommend wedding insurance for additional peace of mind."
    },

    // Service Details
    {
      id: 9,
      category: 'service',
      question: "How many videographers will be at our wedding?",
      answer: "This depends on your package. The Essential package includes one professional videographer. The Signature package includes two videographers for comprehensive coverage and multiple angles. Having two videographers allows us to capture both wide ceremony shots and intimate reactions simultaneously."
    },
    {
      id: 10,
      category: 'service',
      question: "Do you provide drone footage?",
      answer: "Yes! Drone footage is available as an add-on for $500. We're licensed drone operators and will coordinate with your venue to ensure compliance with any restrictions. Drone footage adds stunning aerial perspectives of your venue and surrounding landscape, weather and regulations permitting."
    },
    {
      id: 11,
      category: 'service',
      question: "Can you work with our photographer?",
      answer: "Absolutely! We love collaborating with photographers and have worked with many talented professionals. We coordinate closely to ensure we're not in each other's shots and that both teams can capture the best moments. If you need photographer recommendations, we're happy to suggest trusted professionals we've worked with."
    },
    {
      id: 12,
      category: 'service',
      question: "What is your travel policy?",
      answer: "We're based in Los Angeles and cover all of Southern California with no travel fee. For weddings within California, a flat travel fee applies depending on distance. For destination weddings — domestic or international — we ask that travel, accommodation, and meals are covered. We've filmed in Hawaii, Mexico, Europe, and across the US. Contact us with your location and we'll send a travel quote within 24 hours."
    },

    // Technical & Equipment
    {
      id: 13,
      category: 'technical',
      question: "What equipment do you use?",
      answer: "We shoot on professional cinema-grade camera systems with a range of prime and zoom lenses suited for low light, documentary, and portrait work. Every setup includes broadcast-quality wireless audio for vows and speeches, and we carry full backup systems for every critical piece of gear. You'll never know we're there — but you'll see everything in the final film."
    },
    {
      id: 14,
      category: 'technical',
      question: "Do you provide same-day highlights?",
      answer: "Same-day highlights are included with the Signature package. These are 60-90 second highlight reels delivered within 48-72 hours of your wedding, perfect for sharing on social media or with friends and family who couldn't attend."
    },
    {
      id: 15,
      category: 'technical',
      question: "How do we receive our final films?",
      answer: "All films are delivered via a private online gallery where you can watch, download, and share your videos. The online gallery remains active for 2 years, and we maintain archive copies for your peace of mind."
    },
    {
      id: 16,
      category: 'technical',
      question: "Can you edit our film to specific music?",
      answer: "We include professional music licensing in all packages and work with a library of cinema-quality tracks. If you have specific music requests, we can often accommodate them for an additional licensing fee. We'll discuss music preferences during our planning process to ensure your film reflects your style."
    },

    // Planning & Preparation
    {
      id: 17,
      category: 'planning',
      question: "Do we need to meet before the wedding?",
      answer: "Yes! We schedule a planning meeting 4-6 weeks before your wedding to discuss your timeline, key moments, family dynamics, and any special requests. This can be in person, over video call, or phone - whatever works best for you. This ensures we're fully prepared to capture your day perfectly."
    },
    {
      id: 18,
      category: 'planning',
      question: "What if it rains on our wedding day?",
      answer: "Weather is never a concern for us! We have experience filming in all conditions and carry weather protection for our equipment. Rain can actually create beautiful, romantic footage. We'll work with you and your planner to adapt to any weather conditions while ensuring great footage."
    },
    {
      id: 19,
      category: 'planning',
      question: "Can you film our reception and speeches?",
      answer: "Absolutely! Reception coverage including speeches, first dances, and party moments are included in all full day packages. We use wireless audio systems to ensure clear speech audio and position ourselves discreetly to capture natural reactions and emotions throughout your celebration."
    },
    {
      id: 20,
      category: 'planning',
      question: "Do you offer engagement sessions?",
      answer: "Yes! Engagement sessions are available as a photo add-on starting at $800 and can be added to any photography or combined photo+video package. It's a great way to get comfortable in front of the camera before your wedding day, and the images work beautifully for save-the-dates, wedding websites, and your final gallery. We can also film a short engagement video to incorporate into your wedding film."
    },
    {
      id: 21,
      category: 'planning',
      question: "Can we request specific shots or moments?",
      answer: "Absolutely. We send every couple a shot list and planning questionnaire 4–6 weeks before the wedding. You can request specific family groupings, detail shots, meaningful locations, or moments you don't want missed. We treat your list as a floor — then we go beyond it. The best frames are often the ones no one planned."
    }
  ]

  const categories = [
    { id: 'all', label: 'All Questions' },
    { id: 'pricing', label: 'Pricing & Packages' },
    { id: 'timeline', label: 'Timeline & Process' },
    { id: 'service', label: 'Service Details' },
    { id: 'technical', label: 'Technical' },
    { id: 'planning', label: 'Planning & Preparation' }
  ]

  const filteredFAQs = selectedCategory === 'all'
    ? faqItems
    : faqItems.filter(item => item.category === selectedCategory)

  const toggleItem = (id: number) => {
    setOpenItems(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  return (
    <div className="min-h-screen bg-[#0f0e0c]">
      {/* Hero Section */}
      <section className="py-20 bg-[#0f0e0c]">
        <div className="container mx-auto px-6">
          <AnimatedSection direction="fade" className="text-center mb-12">
            <p className="text-[#BFA181] text-[11px] tracking-widest uppercase mb-5 font-light">Questions</p>
            <h1
              className="font-extrabold text-white leading-tight mb-6"
              style={{ fontSize: 'clamp(48px, 6vw, 72px)', letterSpacing: '-0.02em' }}
            >
              Frequently Asked Questions
            </h1>
            <p className="font-light text-white/55 max-w-[600px] mx-auto" style={{ fontSize: '18px' }}>
              Everything you need to know about our services, pricing, and process.
            </p>
          </AnimatedSection>

          {/* Category Filter */}
          <AnimatedSection direction="fade" delay={0.4}>
            <div className="flex justify-center mb-12">
              <div className="flex flex-wrap gap-2 bg-[#1a1916] rounded-full p-2 max-w-4xl">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      selectedCategory === category.id
                        ? 'text-[#0f0e0c]'
                        : 'text-white/55 hover:text-white'
                    }`}
                    style={selectedCategory === category.id ? { backgroundColor: '#BFA181' } : {}}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ Items */}
      <section className="py-16 bg-[#1a1916]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            {filteredFAQs.map((item, index) => (
              <AnimatedSection
                key={item.id}
                direction="up"
                delay={index * 0.05}
                className="mb-4"
              >
                <div className="bg-[#211f1c] rounded-2xl border border-white/8 overflow-hidden">
                  <button
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-[#2a2724] transition-colors duration-300"
                  >
                    <span className="text-lg font-medium text-white pr-4">
                      {item.question}
                    </span>
                    <svg
                      className={`w-6 h-6 text-gray-400 transition-transform duration-300 flex-shrink-0 ${
                        openItems.includes(item.id) ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openItems.includes(item.id) ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-8 pb-6">
                      <p className="text-gray-300 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-[#0f0e0c]">
        <div className="container mx-auto px-6">
          <AnimatedSection direction="fade" delay={0.6} className="text-center">
            <h2 className="font-extrabold text-white mb-6" style={{ fontSize: 'clamp(32px, 4vw, 48px)', letterSpacing: '-0.02em' }}>Still Have Questions?</h2>
            <p className="font-light text-white/55 mb-8 max-w-2xl mx-auto" style={{ fontSize: '18px' }}>
              Get in touch directly and we'll answer anything about your wedding day.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 hover:scale-105"
                style={{ backgroundColor: '#BFA181', color: '#0f0e0c' }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d4b896')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#BFA181')}
              >
                Contact Us
              </button>
              <a
                href="tel:3235564362"
                className="px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 hover:scale-105"
                style={{ background: 'transparent', border: '1px solid #BFA181', color: '#BFA181' }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#BFA181'; e.currentTarget.style.color = '#0f0e0c' }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#BFA181' }}
              >
                Call (323) 556-4362
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 bg-[#1a1916]">
        <div className="container mx-auto px-6">
          <AnimatedSection direction="fade" delay={0.8}>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-white mb-2">24hr</div>
                <div className="text-gray-400">Average Response Time</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-2">1000+</div>
                <div className="text-gray-400">Weddings Filmed</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-2">15+</div>
                <div className="text-gray-400">Years Experience</div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
