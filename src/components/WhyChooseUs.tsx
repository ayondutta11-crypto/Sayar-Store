import React from 'react';
import { Sparkles, ShieldCheck, HeartHandshake, Scissors, Award, Clock } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const benefits = [
    {
      icon: Sparkles,
      title: 'Curated Premium Fabrics',
      description: 'Hand-inspected mulberry silks, breathable pure linens, rich brocades, and combed cottons designed for beauty and enduring wear.',
    },
    {
      icon: Award,
      title: 'Modern & Traditional Styles',
      description: 'The latest bridal, festive Bihu, workwear, and casual fashion collections refreshed every season.',
    },
    {
      icon: Scissors,
      title: 'Inclusive Sizing & Fitting',
      description: 'Thoughtful cuts across all sizes with personal alteration assistance at our Haibargaon destination.',
    },
    {
      icon: HeartHandshake,
      title: '971+ Trusted Local Reviews',
      description: 'Rated 3.8 / 5 on Google by hundreds of families across Nagaon and surrounding districts of Assam.',
    },
    {
      icon: Clock,
      title: 'Attentive Personal Service',
      description: 'Warm, patient staff in-store to guide your styling choices, plus direct phone ordering via 093955 03674.',
    },
    {
      icon: ShieldCheck,
      title: 'Transparent & Honest Value',
      description: 'Fair pricing with complete clarity on textile compositions, care instructions, and honest craftsmanship.',
    },
  ];

  return (
    <section className="py-20 sm:py-24 bg-[#FAF7F2] border-b border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-[#EFE8DE] text-[#8C6D2B] border border-[#DDD4C5] mb-3">
            <Sparkles className="w-3 h-3 text-[#A47E38]" />
            <span>The Sayar Difference</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#141414]">
            Why Choose Sayar Store
          </h2>
          <p className="text-sm sm:text-base text-[#6B655D] mt-2">
            Elevating your fashion experience in Nagaon through authentic craftsmanship, curated designs, and genuine warmth.
          </p>
        </div>

        {/* 6 Feature Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {benefits.map((b, idx) => {
            const Icon = b.icon;
            return (
              <div
                key={idx}
                className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E8E2D9] hover:border-[#C5A059] hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#FAF4EB] text-[#8C6D2B] flex items-center justify-center mb-5 group-hover:bg-[#141414] group-hover:text-[#C5A059] transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-editorial text-xl font-bold text-[#141414] mb-2 group-hover:text-[#8C6D2B] transition-colors">
                    {b.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B655D] leading-relaxed">
                    {b.description}
                  </p>
                </div>
                
                <div className="pt-4 mt-4 border-t border-[#F2ECE4] flex items-center justify-between text-[11px] font-mono text-[#8C8377]">
                  <span>Pillar 0{idx + 1}</span>
                  <span className="text-[#C5A059] font-bold">Sayar Promise</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
