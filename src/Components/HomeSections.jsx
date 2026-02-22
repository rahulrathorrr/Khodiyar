import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function HomeSections() {
  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="bg-[#2c1338] text-white w-full overflow-hidden">
      
      {/* SECTION 1: Products & Services */}
      <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        <motion.div 
          className="lg:w-1/2 space-y-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
        >
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Three products. <span className="text-[#e57cd8] italic">Five services.</span> One clear direction.
          </h2>
          <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
            <p>
              We are currently deep in the build phase of three AI-first SaaS products -NestDocs, LoopMind, and SentryDesk. None of them are on the market yet. All of them are solving problems we watched real teams struggle with. The builds are running on scalable cloud infrastructure, the APIs are being hardened, and the UX is being tested on real workflows.
            </p>
            <p>
              On the services side, we work with startups and growing product teams to design, develop, and deploy AI capabilities they cannot build in-house -from custom machine learning models to full conversational AI systems. We do not hand you a generic integration. We build the thing you actually need.
            </p>
          </div>
        </motion.div>
        
        {/* Image Section */}
        <motion.div 
          className="lg:w-1/2 w-full relative"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute inset-0 bg-[#e57cd8] blur-[100px] opacity-20 rounded-full" />
          <img 
            src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop" 
            alt="AI Infrastructure" 
            className="relative z-10 rounded-2xl shadow-[0_0_40px_rgba(229,124,216,0.15)] border border-white/10 object-cover w-full h-[450px]"
          />
        </motion.div>
      </section>

      {/* SECTION 2: Why We Exist (Short Version) */}
      <section className="py-24 px-6 relative border-y border-white/5 bg-black/20">
        <motion.div 
          className="max-w-4xl mx-auto text-center space-y-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
        >
          <h2 className="text-3xl md:text-5xl font-bold">
            Most AI is still sitting in a deck somewhere.
          </h2>
          <div className="space-y-6 text-gray-300 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            <p>
              We have seen it too many times. A team gets excited about AI, hires a consultant, gets a roadmap, and six months later nothing is in production. The gap between "AI strategy" and "AI running in your system" is where most projects die.
            </p>
            <p className="text-white font-medium">
              We live in that gap. Our job is to close it. We build things that are actually deployed, actually used, and actually making someone's workday easier. That is the bar we hold ourselves to.
            </p>
          </div>
        </motion.div>
      </section>

      {/* SECTION 3: EXACT TEXT BLOCKS AS REQUESTED */}
      <section className="py-24 px-6 md:px-16 max-w-4xl mx-auto">
        <motion.div 
          className="space-y-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeUp}
        >
          
          {/* Block 1 */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Turning messy data into structured intelligence
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              Documents, forms, emails, tickets, logs -there is a massive amount of information locked inside unstructured sources in every organisation. We build systems that read, understand, extract, and route that information without any manual intervention.
            </p>
          </div>

          {/* Block 2 */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Building AI into products that people actually use every day
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              Not a chatbot bolted onto a website. Actual AI embedded into the workflows people already rely on. That means product design, backend ML, API integration, and frontend delivery -all of it, handled.
            </p>
          </div>

          {/* Block 3 */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Moving fast without making things fragile
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              Speed is only useful if what you ship does not collapse at scale. We build on modern cloud-native architecture so that what we ship in week four can still handle 10x the load by month six.
            </p>
          </div>

        </motion.div>
      </section>

      {/* SECTION 4: CTA */}
      <section className="py-20 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-[#2c1338] via-[#e57cd8]/10 to-[#2c1338]" />
        
        <motion.div 
          className="max-w-4xl mx-auto text-center relative z-10 p-12 bg-black/30 backdrop-blur-sm border border-[#e57cd8]/30 rounded-3xl shadow-[0_0_50px_rgba(229,124,216,0.1)]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Something in here sounds like your problem?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Take a look at the products we are building, or read through what we offer as services. If something clicks -
            <Link to="/contact" className="text-[#e57cd8] font-bold hover:underline mx-2 relative inline-block">
              reach out.
            </Link>
            We prefer a ten-minute conversation to a three-page proposal.
          </p>
        </motion.div>
      </section>

    </div>
  );
}