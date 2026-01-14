import { Building2, Users, Globe, Award, Target, Truck } from 'lucide-react';

const About = () => {
  const milestones = [
    { year: '2010', title: 'Company Founded', description: 'Started operations in Hyderabad' },
    { year: '2015', title: 'Expansion', description: 'Expanded to 10+ cities' },
    { year: '2020', title: 'Growth', description: 'Partnered with 20+ brands' },
    { year: '2025', title: 'Today', description: 'Serving 500+ businesses nationwide' },
  ];

  const values = [
    {
      icon: <Award className="w-6 h-6" />,
      title: 'Quality Assurance',
      description: 'We source only from licensed and certified pharmaceutical manufacturers',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Customer First',
      description: 'Dedicated support and personalized service for all our B2B partners',
    },
    {
      icon: <Truck className="w-6 h-6" />,
      title: 'Reliable Distribution',
      description: 'Efficient logistics network ensuring timely delivery across regions',
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: 'Competitive Pricing',
      description: 'Best wholesale rates for bulk orders without compromising quality',
    },
  ];

  return (
    <div className="bg-slate-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-cyan-700 to-cyan-900 text-white py-20" data-testid="about-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="about-title">
            About Karthikeya Medical Agencies
          </h1>
          <p className="text-xl text-cyan-100 max-w-3xl mx-auto">
            A trusted name in pharmaceutical distribution, committed to delivering quality generic medicines to healthcare businesses across India.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 md:py-24 bg-white" data-testid="company-story">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Founded in 2010, Karthikeya Medical Agencies began with a simple mission: to provide healthcare businesses with reliable access to quality generic medicines at competitive prices.
                </p>
                <p>
                  Over the years, we've built strong partnerships with leading pharmaceutical manufacturers like Cipla, Alkem Laboratories, Orlyford, Leeford, Aarotax Pharmaceuticals, and Biochem, ensuring that our clients receive authentic products.
                </p>
                <p>
                  Today, we serve over 500 medical stores, hospitals, clinics, and distributors across 50+ cities, with a product range exceeding 500 medicines across various categories.
                </p>
              </div>
            </div>
            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1724709162875-fe100dd0e04b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTF8MHwxfHNlYXJjaHw0fHxwaGFybWFjZXV0aWNhbCUyMHdhcmVob3VzZSUyMHNoZWx2ZXMlMjBtZWRpY2luZSUyMGJveGVzfGVufDB8fHx8MTc2ODM5NzIxMnww&ixlib=rb-4.1.0&q=85"
                alt="Pharmaceutical warehouse"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 bg-slate-50" data-testid="mission-vision">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-slate-200">
              <div className="w-14 h-14 bg-cyan-100 rounded-xl flex items-center justify-center text-cyan-700 mb-6">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
              <p className="text-slate-600 leading-relaxed">
                To be the most trusted pharmaceutical distribution partner by ensuring consistent availability of quality generic medicines, competitive pricing, and exceptional service to healthcare businesses.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-slate-200">
              <div className="w-14 h-14 bg-cyan-100 rounded-xl flex items-center justify-center text-cyan-700 mb-6">
                <Globe className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
              <p className="text-slate-600 leading-relaxed">
                To expand our reach across India, bringing affordable and authentic pharmaceutical products to every corner, making healthcare accessible to all.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-white" data-testid="values-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              The principles that guide our business operations and relationships with partners
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center" data-testid={`value-card-${index}`}>
                <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center text-cyan-700 mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{value.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24 bg-slate-50" data-testid="timeline-section">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Journey</h2>
            <p className="text-lg text-slate-600">Milestones that shaped our growth</p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-cyan-200"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                  data-testid={`milestone-${index}`}
                >
                  <div className="flex-1 text-right">
                    {index % 2 === 0 && (
                      <div className="bg-white rounded-xl p-6 border border-slate-200 inline-block">
                        <div className="text-2xl font-bold text-cyan-700 mb-2">{milestone.year}</div>
                        <h3 className="text-xl font-semibold text-slate-900 mb-2">{milestone.title}</h3>
                        <p className="text-sm text-slate-600">{milestone.description}</p>
                      </div>
                    )}
                  </div>
                  <div className="w-4 h-4 bg-cyan-700 rounded-full border-4 border-white shadow-lg z-10"></div>
                  <div className="flex-1">
                    {index % 2 !== 0 && (
                      <div className="bg-white rounded-xl p-6 border border-slate-200 inline-block">
                        <div className="text-2xl font-bold text-cyan-700 mb-2">{milestone.year}</div>
                        <h3 className="text-xl font-semibold text-slate-900 mb-2">{milestone.title}</h3>
                        <p className="text-sm text-slate-600">{milestone.description}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure */}
      <section className="py-16 md:py-24 bg-white" data-testid="infrastructure-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1681514583222-0579e6835666?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwZGVsaXZlcnklMjB2YW4lMjBsb2dpc3RpY3N8ZW58MHx8fHwxNzY4Mzk3MjE3fDA&ixlib=rb-4.1.0&q=85"
                alt="Medical delivery logistics"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Infrastructure & Logistics</h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Our modern warehouse facilities are equipped with temperature-controlled storage to maintain medicine quality and efficacy.
                </p>
                <p>
                  We operate a fleet of refrigerated vehicles for timely delivery, ensuring medicines reach you in optimal condition.
                </p>
                <p>
                  With strategically located distribution centers across major cities, we guarantee fast turnaround times for bulk orders.
                </p>
              </div>
              <div className="mt-8 space-y-3">
                <div className="flex items-center gap-3">
                  <Building2 className="w-5 h-5 text-cyan-700" />
                  <span className="text-slate-700 font-medium">5000+ sq ft warehouse facility</span>
                </div>
                <div className="flex items-center gap-3">
                  <Truck className="w-5 h-5 text-cyan-700" />
                  <span className="text-slate-700 font-medium">15+ delivery vehicles</span>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-cyan-700" />
                  <span className="text-slate-700 font-medium">Coverage across 50+ cities</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-cyan-50" data-testid="certifications-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Licensed & Certified</h2>
          <p className="text-slate-600 mb-8">
            We operate with all necessary licenses and comply with pharmaceutical distribution regulations
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="bg-white px-6 py-3 rounded-lg border border-cyan-200 text-slate-700 font-medium">
              Drug License Certified
            </div>
            <div className="bg-white px-6 py-3 rounded-lg border border-cyan-200 text-slate-700 font-medium">
              GST Registered
            </div>
            <div className="bg-white px-6 py-3 rounded-lg border border-cyan-200 text-slate-700 font-medium">
              ISO 9001:2015
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;