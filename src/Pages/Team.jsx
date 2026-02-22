import { motion } from 'framer-motion';

export default function Team() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="bg-[#2c1338] text-white w-full overflow-hidden min-h-screen">
      
      {/* ==========================================
          PAGE INTRO SECTION
      ========================================== */}
      <section className="relative pt-32 pb-16 px-6 md:px-16 flex flex-col justify-center border-b border-white/10">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.15, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#e57cd8] blur-[120px] rounded-full pointer-events-none"
        />

        <motion.div 
          className="relative z-10 w-full max-w-7xl mx-auto"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">The Team</h1>
          
          <div className="text-base md:text-lg text-gray-300 space-y-5 max-w-4xl">
            <p className="font-bold text-white text-xl md:text-2xl mb-2">
              We are the people who actually do the work.
            </p>
            <p>
              There is no large team behind a fancy glass door somewhere. There is a small, focused group of people who design, build, test, and ship everything you see on this site. We think that is a good thing. Small means fewer handoffs, less coordination overhead, and more direct accountability. The person you talk to in the first call is the person working on your project.
            </p>
            <p>
              Khodiyar eSolutions was incorporated in Ahmedabad because that is where we are from and where we intend to stay. The startup ecosystem here is growing and we are building with it, not moving somewhere else when it gets interesting.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ==========================================
          WHAT WE BRING: Technical Depth
      ========================================== */}
      <section className="py-16 px-6 md:px-16 bg-[#2c1338] border-b border-white/5">
        <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
          
          <motion.div className="lg:w-[55%] space-y-6" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}>
            <div className="border-l-4 border-[#e57cd8] pl-4 mb-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-1">Technical depth across the AI stack</h2>
            </div>
            
            <div className="space-y-4 text-gray-300 text-base md:text-lg">
              <p>Our team is built around people who have worked at the intersection of machine learning, software engineering, and product thinking. Not one or two of those -all three. That combination matters because AI products fail at the seams between these disciplines more often than they fail from any single technical mistake. When the ML person, the engineer, and the product thinker are the same people or are in constant conversation, those seams shrink.</p>
            </div>
          </motion.div>

          {/* Abstract Venn Diagram Animation (ML, SE, Product) */}
          <motion.div className="lg:w-[45%] w-full h-[350px] bg-black/40 border border-[#e57cd8]/20 rounded-2xl relative flex items-center justify-center overflow-hidden shadow-2xl" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
             <div className="relative w-48 h-48">
                <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 3, repeat: Infinity }} className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-28 rounded-full border-2 border-[#e57cd8] bg-[#e57cd8]/10 mix-blend-screen flex items-center justify-center shadow-[0_0_20px_#e57cd8]" />
                <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 3, delay: 1, repeat: Infinity }} className="absolute bottom-4 left-4 w-28 h-28 rounded-full border-2 border-blue-400 bg-blue-400/10 mix-blend-screen flex items-center justify-center shadow-[0_0_20px_rgba(96,165,250,0.5)]" />
                <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 3, delay: 2, repeat: Infinity }} className="absolute bottom-4 right-4 w-28 h-28 rounded-full border-2 border-emerald-400 bg-emerald-400/10 mix-blend-screen flex items-center justify-center shadow-[0_0_20px_rgba(52,211,153,0.5)]" />
                {/* Core intersection pulse */}
                <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.5, repeat: Infinity }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white blur-[5px]" />
             </div>
          </motion.div>

        </div>
      </section>

      {/* ==========================================
          WHAT WE BRING: Depth over breadth
      ========================================== */}
      <section className="py-16 px-6 md:px-16 bg-black/20 border-b border-white/5">
        <div className="w-full max-w-7xl mx-auto flex flex-col-reverse lg:flex-row gap-12 items-center">
          
          <motion.div className="lg:w-[45%] w-full h-[350px] relative rounded-2xl overflow-hidden shadow-2xl border border-blue-400/20" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <div className="absolute inset-0 bg-blue-500 mix-blend-overlay opacity-20 z-10"></div>
            <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" alt="Depth over breadth" className="w-full h-full object-cover grayscale" />
          </motion.div>

          <motion.div className="lg:w-[55%] space-y-6" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}>
            <div className="border-l-4 border-blue-400 pl-4 mb-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-1">A preference for depth over breadth</h2>
            </div>
            
            <div className="space-y-4 text-gray-300 text-base md:text-lg">
              <p>We do not take on every kind of project. We focus on AI-first software -products and integrations where the intelligence layer is central, not decorative. That means we get better at a specific kind of problem over time rather than spreading thin across everything. The products we are building ourselves make us better at the services we offer, and the services we offer make our products more grounded. The two tracks reinforce each other.</p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ==========================================
          WHAT WE BRING: Based in Ahmedabad
      ========================================== */}
      <section className="py-16 px-6 md:px-16 bg-[#2c1338] border-b border-white/5">
        <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
          
          <motion.div className="lg:w-[55%] space-y-6" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}>
            <div className="border-l-4 border-emerald-400 pl-4 mb-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-1">Based in Ahmedabad, working everywhere</h2>
            </div>
            
            <div className="space-y-4 text-gray-300 text-base md:text-lg">
              <p>Our physical address is on The Link in Navrangpura. Our clients and collaborators are spread across India and beyond. We do not think geography limits what a small, well-organised team can build or who they can build it with. We use the tools that make distributed collaboration work and we are rigorous about documentation and communication because of it.</p>
            </div>
          </motion.div>

          {/* Location Ping Animation */}
          <motion.div className="lg:w-[45%] w-full h-[350px] bg-[#1a0f22] border border-emerald-400/20 rounded-2xl relative flex items-center justify-center overflow-hidden shadow-2xl" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            {/* Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            
            {/* Ping Node */}
            <div className="relative flex items-center justify-center">
               <motion.div 
                 animate={{ scale: [1, 2.5], opacity: [0.8, 0] }}
                 transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                 className="absolute w-12 h-12 bg-emerald-400 rounded-full"
               />
               <motion.div 
                 animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                 transition={{ duration: 2, delay: 0.5, repeat: Infinity, ease: "easeOut" }}
                 className="absolute w-12 h-12 bg-emerald-400 rounded-full"
               />
               <div className="relative w-4 h-4 bg-emerald-400 rounded-full shadow-[0_0_15px_#34d399] z-10" />
               <div className="absolute top-8 text-emerald-400 font-mono text-xs tracking-widest whitespace-nowrap">AHMEDABAD : 23.0225° N, 72.5714° E</div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ==========================================
          GROWTH SECTION
      ========================================== */}
      <section className="py-20 px-6 md:px-16 bg-black/30 border-b border-white/5 relative">
        <motion.div 
          className="max-w-4xl mx-auto space-y-8 relative z-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              We are not trying to scale by adding headcount. <br className="hidden md:block"/>
              <span className="text-[#e57cd8] italic">We are trying to scale by getting sharper.</span>
            </h2>
          </div>
          
          <div className="space-y-6 text-gray-300 text-lg md:text-xl leading-relaxed text-center">
            <p>
              There is a version of growth where a small team adds more people to handle more projects and eventually becomes a medium-sized firm that operates on overhead and process. We are not interested in that version. We want to stay small enough that everyone on the team is technically sharp and operationally hands-on, and grow by taking on harder problems rather than more of the same ones.
            </p>
            <p>
              That means we are selective about who we bring in. We hire people who are genuinely curious about how AI systems behave in the real world -not just people who can implement the standard stack. We look for people who read papers and also deploy code, who care about the user experience of a model output and also about the infrastructure that delivers it.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ==========================================
          PHILOSOPHY SECTION
      ========================================== */}
      <section className="py-24 px-6 md:px-16 relative bg-[#2c1338]">
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
        
        <motion.div 
          className="max-w-5xl mx-auto bg-white/5 border border-white/10 p-10 md:p-16 rounded-3xl relative z-10 shadow-[0_0_50px_rgba(229,124,216,0.05)]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <div className="border-l-4 border-orange-400 pl-6 mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
              We make things that run.
            </h2>
            <p className="text-orange-400 text-xl font-mono">Not decks that describe things that could run.</p>
          </div>
          
          <div className="space-y-6 text-gray-300 text-base md:text-lg">
            <p>
              We came up in an environment where the distance between an idea and a shipped product was treated as a feature, not a bug. Longer timelines, bigger scopes, more deliverables -all of it insulating from the judgment of having something in front of actual users. We reject that entirely.
            </p>
            <p>
              We believe the fastest path to knowing if something works is to build a version of it and watch real people use it. Not a prototype. Not a mockup. A thing that runs. Then you iterate from there, informed by what actually happened instead of what you thought would happen.
            </p>
            <p className="font-semibold text-white">
              That is how we build our products and that is how we approach client work. Get something real in front of real conditions as fast as the engineering quality allows. Then learn from it.
            </p>
          </div>
        </motion.div>
      </section>

    </div>
  );
}






