import { motion } from 'framer-motion';

export default function HowWeWork() {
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
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">How We Work</h1>
          
          <div className="text-base md:text-lg text-gray-300 space-y-5 max-w-4xl">
            <p className="font-bold text-white text-xl md:text-2xl mb-2">
              We will not make you sit through a discovery call just to tell you our process has five phases.
            </p>
            <p>
              Most "how we work" pages are the same. Discover. Define. Design. Develop. Deploy. Maybe a sixth D somewhere. It sounds structured. It rarely reflects what actually happens when you are trying to ship something complex in the real world.
            </p>
            <p>
              This page is an honest description of how we approach work -what we do at each stage, why we do it that way, and where the points of friction usually are so you know what to expect before we start.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ==========================================
          STAGE 1 (Text Left, Image Right)
      ========================================== */}
      <section className="py-16 px-6 md:px-16 bg-[#2c1338] border-b border-white/5">
        <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
          
          <motion.div className="lg:w-[55%] space-y-6" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}>
            <div className="border-l-4 border-[#e57cd8] pl-4 mb-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-1">Stage 1 -Figure out the actual problem</h2>
            </div>
            
            <div className="space-y-4 text-gray-300 text-base md:text-lg">
              <p>Before we write a line of code or train anything, we spend time understanding what is actually going wrong. Not what the brief says. The brief is a symptom. The problem is somewhere upstream.</p>
              <p>This usually means a short, focused conversation about what is happening right now -how work is flowing, where it is getting stuck, what the current solution looks like and why it is not enough. We ask uncomfortable questions at this stage because it is cheaper to surface a wrong assumption here than three months into a build.</p>
              <p>The output is a shared understanding of the problem and a rough hypothesis about what kind of solution would actually fix it. If there is a faster, simpler fix than what you originally had in mind, we will say so. We would rather lose a project than build the wrong thing.</p>
            </div>
          </motion.div>

          <motion.div className="lg:w-[45%] w-full h-[350px] relative rounded-2xl overflow-hidden shadow-2xl border border-[#e57cd8]/20" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <div className="absolute inset-0 bg-[#e57cd8] mix-blend-overlay opacity-20 z-10"></div>
            <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop" alt="Figure out the actual problem" className="w-full h-full object-cover grayscale" />
          </motion.div>

        </div>
      </section>

      {/* ==========================================
          STAGE 2 (Anim Left, Text Right)
      ========================================== */}
      <section className="py-16 px-6 md:px-16 bg-black/20 border-b border-white/5">
        <div className="w-full max-w-7xl mx-auto flex flex-col-reverse lg:flex-row gap-12 items-center">
          
          {/* Custom Animation: Data Scanning/Processing */}
          <motion.div className="lg:w-[45%] w-full h-[350px] bg-[#1a0f22] border border-blue-400/20 rounded-2xl relative flex items-center justify-center overflow-hidden shadow-2xl" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <div className="w-4/5 h-4/5 flex flex-col justify-between relative">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="w-full h-8 bg-white/5 border border-white/10 rounded flex items-center px-4 overflow-hidden relative">
                  <div className="w-2 h-2 rounded-full bg-blue-400/50 mr-4"></div>
                  <div className="h-2 bg-white/20 rounded" style={{ width: `${Math.random() * 60 + 20}%` }}></div>
                  <motion.div 
                    animate={{ x: [-100, 400] }} 
                    transition={{ duration: 2, delay: i * 0.2, repeat: Infinity, ease: "linear" }}
                    className="absolute top-0 bottom-0 w-8 bg-gradient-to-r from-transparent via-blue-400/30 to-transparent skew-x-12"
                  />
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div className="lg:w-[55%] space-y-6" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}>
            <div className="border-l-4 border-blue-400 pl-4 mb-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-1">Stage 2 -Data first, always</h2>
            </div>
            
            <div className="space-y-4 text-gray-300 text-base md:text-lg">
              <p>If the solution involves any kind of machine learning or AI system -which for most of our work it does -the first real technical conversation is about data. Not architecture. Not model selection. Data.</p>
              <p>Where does it live? What does it look like? How was it collected? How much of it is there? How clean is it? Has any of it been labelled? These questions determine whether a proposed approach is viable, how long it will take, and where the risk sits.</p>
              <p>We do a structured data assessment at this stage. If the data situation is weak -sparse, noisy, or inaccessible -we build a data strategy alongside the technical plan. There is no point planning a model if the data cannot support one.</p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ==========================================
          STAGE 3 (Text Left, Anim Right)
      ========================================== */}
      <section className="py-16 px-6 md:px-16 bg-[#2c1338] border-b border-white/5">
        <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
          
          <motion.div className="lg:w-[55%] space-y-6" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}>
            <div className="border-l-4 border-emerald-400 pl-4 mb-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-1">Stage 3 -Build in short, visible cycles</h2>
            </div>
            
            <div className="space-y-4 text-gray-300 text-base md:text-lg">
              <p>We do not disappear for two months and resurface with a finished product. We build in short cycles -typically one to two weeks -and show you something real at the end of each one. Not a slide. Something running.</p>
              <p>This keeps assumptions visible and mistakes cheap. If we built something based on a misunderstanding, it shows up in week two rather than week eight. We would rather have a hard conversation about a two-week build than a very hard conversation about a three-month one.</p>
              <p>Each cycle ends with a clear picture of what is done, what is next, and whether the plan needs to change based on what we just learned. It usually does, at least a little. That is normal. We plan for it.</p>
            </div>
          </motion.div>

          {/* Custom Animation: Looping Cycle */}
          <motion.div className="lg:w-[45%] w-full h-[350px] bg-black/40 border border-emerald-400/20 rounded-2xl relative flex items-center justify-center overflow-hidden shadow-2xl" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="w-48 h-48 border-[3px] border-dashed border-emerald-400/40 rounded-full relative flex items-center justify-center"
            >
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-16 h-16 bg-emerald-400/20 border-2 border-emerald-400 rounded-full shadow-[0_0_30px_rgba(52,211,153,0.4)]"
              />
              <div className="absolute -top-3 w-6 h-6 bg-emerald-400 rounded-full shadow-[0_0_15px_#34d399]" />
              <div className="absolute -bottom-3 w-6 h-6 bg-emerald-400/50 rounded-full" />
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* ==========================================
          STAGE 4 (Image Left, Text Right)
      ========================================== */}
      <section className="py-16 px-6 md:px-16 bg-black/20 border-b border-white/5">
        <div className="w-full max-w-7xl mx-auto flex flex-col-reverse lg:flex-row gap-12 items-center">
          
          <motion.div className="lg:w-[45%] w-full h-[350px] relative rounded-2xl overflow-hidden shadow-2xl border border-orange-400/20" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <div className="absolute inset-0 bg-orange-500 mix-blend-overlay opacity-20 z-10"></div>
            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" alt="Rigorous Evaluation" className="w-full h-full object-cover grayscale" />
          </motion.div>

          <motion.div className="lg:w-[55%] space-y-6" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}>
            <div className="border-l-4 border-orange-400 pl-4 mb-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-1">Stage 4 -Evaluation that is actually rigorous</h2>
            </div>
            
            <div className="space-y-4 text-gray-300 text-base md:text-lg">
              <p>We do not ship AI systems without putting them through proper evaluation. That means testing against a dataset that was held out from training, stress-testing against edge cases and adversarial inputs, and checking performance across the dimensions that matter for your specific use case -not just the ones that make the model look good.</p>
              <p>For conversational systems, that means red-teaming. For extraction systems, that means accuracy benchmarks across document types. For prediction models, that means out-of-sample validation against real historical data. The evaluation criteria are defined before we start building, not after.</p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ==========================================
          STAGE 5 (Text Left, Image Right)
      ========================================== */}
      <section className="py-16 px-6 md:px-16 bg-[#2c1338] border-b border-white/5">
        <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
          
          <motion.div className="lg:w-[55%] space-y-6" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}>
            <div className="border-l-4 border-purple-400 pl-4 mb-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-1">Stage 5 -Deploy to something real, then stabilise</h2>
            </div>
            
            <div className="space-y-4 text-gray-300 text-base md:text-lg">
              <p>We deploy to cloud infrastructure that is built to handle production loads -not a single server, not a notebook endpoint, not a demo environment. Real infrastructure with logging, monitoring, and alerting from day one.</p>
              <p>The week after a deployment is when things surface that did not show up in testing. We stay close during that period. If something behaves unexpectedly in production, we treat it as a build issue, not a user education problem, and we fix it.</p>
            </div>
          </motion.div>

          <motion.div className="lg:w-[45%] w-full h-[350px] relative rounded-2xl overflow-hidden shadow-2xl border border-purple-400/20" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <div className="absolute inset-0 bg-purple-500 mix-blend-overlay opacity-20 z-10"></div>
            <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2034&auto=format&fit=crop" alt="Deploy to something real" className="w-full h-full object-cover grayscale" />
          </motion.div>

        </div>
      </section>

      {/* ==========================================
          STAGE 6 (Anim Left, Text Right)
      ========================================== */}
      <section className="py-16 px-6 md:px-16 bg-black/20 border-b border-white/5">
        <div className="w-full max-w-7xl mx-auto flex flex-col-reverse lg:flex-row gap-12 items-center">
          
          {/* Custom Animation: Code/Documentation Box */}
          <motion.div className="lg:w-[45%] w-full h-[350px] bg-[#1a0f22] border border-[#e57cd8]/20 rounded-2xl relative flex items-center justify-center overflow-hidden shadow-2xl" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
             <div className="w-48 h-56 bg-white/5 border border-white/10 rounded-lg p-5 flex flex-col gap-3 relative overflow-hidden">
                <div className="w-full h-3 bg-white/20 rounded"></div>
                <div className="w-3/4 h-3 bg-white/20 rounded"></div>
                <div className="w-full h-3 bg-white/10 rounded mt-4"></div>
                <div className="w-5/6 h-3 bg-white/10 rounded"></div>
                <div className="w-full h-3 bg-white/10 rounded"></div>
                <div className="w-2/3 h-3 bg-white/10 rounded"></div>
                {/* Simulated compiling/typing line */}
                <motion.div 
                  animate={{ y: [0, 150, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute left-0 w-full h-0.5 bg-[#e57cd8] shadow-[0_0_10px_#e57cd8]"
                />
             </div>
          </motion.div>

          <motion.div className="lg:w-[55%] space-y-6" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}>
            <div className="border-l-4 border-[#e57cd8] pl-4 mb-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-1">Stage 6 -Documentation and handoff that actually works</h2>
            </div>
            
            <div className="space-y-4 text-gray-300 text-base md:text-lg">
              <p>When we finish, your team can own what we built. Every system we ship comes with architecture documentation, API references, environment setup instructions, and a description of how the model works well enough that a developer who was not part of the build can maintain and extend it.</p>
              <p>We do not lock you into a dependency on us. We build things that last beyond the engagement.</p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ==========================================
          OUTRO SECTION
      ========================================== */}
      <section className="py-24 px-6 md:px-16 relative bg-[#2c1338]">
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
        
        <motion.div 
          className="max-w-4xl mx-auto bg-black/30 border border-white/10 p-10 md:p-14 rounded-3xl relative z-10 shadow-2xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
            A few things worth knowing upfront
          </h2>
          
          <div className="space-y-6 text-gray-300 text-base md:text-lg">
            <p>
              We take fewer projects than we could, so we can give each one more. That means our availability is not always immediate, but when we take something on, it gets real attention.
            </p>
            <p>
              We do not do fixed-scope projects on complex AI problems. Scope changes because understanding deepens as the build progresses. We prefer milestone-based engagements where scope is reviewed at each stage rather than locked in at the start.
            </p>
            <p>
              We will tell you when something is not going the way it should, before you ask. That is not a promise we make lightly, but it is one we hold ourselves to.
            </p>
          </div>
        </motion.div>
      </section>

    </div>
  );
}