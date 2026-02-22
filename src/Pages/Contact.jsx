import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Globe, Zap, HelpCircle, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formStatus, setFormStatus] = useState('idle'); // idle, submitting, success

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    // Simulating API call/network request with a 1.5 second delay
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  return (
    <div className="bg-[#2c1338] text-white w-full overflow-hidden min-h-screen">
      
      {/* ==========================================
          PAGE INTRO SECTION
      ========================================== */}
      <section className="relative pt-32 pb-16 px-6 md:px-16 flex flex-col justify-center border-b border-white/10">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#e57cd8] blur-[150px] rounded-full pointer-events-none"
        />

        <motion.div 
          className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <div className="lg:w-3/5">
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-bold mb-8">Contact</motion.h1>
            
            <motion.div variants={fadeUp} className="text-lg md:text-xl text-gray-300 space-y-6 max-w-2xl">
              <p className="font-bold text-white text-2xl md:text-3xl mb-4 leading-tight">
                No forms with fifteen fields. No "we'll get back to you within 5 business days."
              </p>
              <p>
                If you have read enough of this site to think there might be something here worth a conversation, reach out. We read every message and we respond to the ones that are a real fit -usually within a day or two, not a week.
              </p>
              <p>
                Be direct. Tell us what you are building or what problem you are dealing with. We will tell you whether we can help, whether we are the right people to help, and what a conversation would look like from there. We do not do long discovery processes before we know whether there is something worth discovering.
              </p>
            </motion.div>
          </div>

          {/* Animated Visual Box (Email/Routing concept) */}
          <motion.div variants={fadeUp} className="lg:w-2/5 w-full h-[350px] bg-black/30 border border-white/10 rounded-3xl relative flex items-center justify-center overflow-hidden shadow-[0_0_50px_rgba(229,124,216,0.1)]">
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Center Node */}
              <motion.div 
                animate={{ scale: [1, 1.1, 1] }} 
                transition={{ duration: 2, repeat: Infinity }} 
                className="w-20 h-20 bg-[#e57cd8]/20 border-2 border-[#e57cd8] rounded-full z-20 flex items-center justify-center shadow-[0_0_30px_#e57cd8]"
              >
                <Mail className="w-8 h-8 text-[#e57cd8]" />
              </motion.div>

              {/* Orbiting particles (Messages) */}
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 6, repeat: Infinity, ease: "linear" }} className="absolute w-64 h-64 border border-white/10 rounded-full z-10">
                <div className="absolute -top-2 left-1/2 w-4 h-4 bg-blue-400 rounded-full shadow-[0_0_10px_#60a5fa]" />
                <div className="absolute -bottom-2 right-1/4 w-3 h-3 bg-emerald-400 rounded-full shadow-[0_0_10px_#34d399]" />
              </motion.div>
              
              <motion.div animate={{ rotate: -360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="absolute w-96 h-96 border border-dashed border-white/5 rounded-full z-10">
                <div className="absolute top-1/4 -left-2 w-5 h-5 bg-[#e57cd8] rounded-full shadow-[0_0_15px_#e57cd8]" />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ==========================================
          REACH US INFO SECTION
      ========================================== */}
      <section className="py-20 px-6 md:px-16 bg-black/20 border-b border-white/5">
        <motion.div 
          className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >
          {/* Email Info */}
          <motion.div variants={fadeUp} className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors group">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-[#e57cd8]/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Mail className="text-[#e57cd8] w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold">Email -for project conversations and partnership inquiries</h3>
            </div>
            <a href="mailto:hello@khodiyaresol.in" className="text-[#e57cd8] text-xl font-mono tracking-wide mb-4 inline-block hover:underline">
              hello@khodiyaresol.in
            </a>
            <p className="text-gray-300 leading-relaxed">
              This is the right address if you want to talk about a services engagement, get on the early access list for one of our products, or explore whether there is a collaboration that makes sense.
            </p>
          </motion.div>

          {/* Early Access Info */}
          <motion.div variants={fadeUp} className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors group">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Zap className="text-blue-400 w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold">Early access and product beta applications</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              If you want to be considered for early access to NestDocs, LoopMind, or SentryDesk, email us with the product name in the subject line and a short description of the workflow or problem you want to apply it to. We are selecting early access participants based on fit, not first-come-first-served -the goal is to work with teams whose use cases will give us the most useful signal.
            </p>
          </motion.div>

          {/* Office Address */}
          <motion.div variants={fadeUp} className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors group">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <MapPin className="text-emerald-400 w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold">Registered office</h3>
            </div>
            <p className="text-gray-300 leading-relaxed font-medium text-lg">
              Khodiyar eSolutions Private Limited <br/>
              6th Floor, 611, The Link, Nr. Vijay Cross Road, <br/>
              Navrangpura, Ahmedabad, Gujarat -380009, India
            </p>
          </motion.div>

          {/* Domain */}
          <motion.div variants={fadeUp} className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors group">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Globe className="text-orange-400 w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold">Domain</h3>
            </div>
            <a href="https://khodiyaresol.in" target="_blank" rel="noreferrer" className="text-orange-400 text-xl font-mono tracking-wide inline-block hover:underline">
              khodiyaresol.in
            </a>
          </motion.div>

        </motion.div>
      </section>

      {/* ==========================================
          FAQ SECTION (THINGS WE GET ASKED)
      ========================================== */}
      <section className="py-20 px-6 md:px-16 bg-[#2c1338] border-b border-white/5 relative">
        <motion.div 
          className="w-full max-w-4xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-12">
            <HelpCircle className="w-10 h-10 text-[#e57cd8]" />
            <h2 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-tight">THINGS WE GET ASKED</h2>
          </motion.div>

          <div className="space-y-8">
            {/* FAQ 1 */}
            <motion.div variants={fadeUp} className="border-l-4 border-white/20 pl-6 hover:border-[#e57cd8] transition-colors duration-300">
              <h3 className="text-2xl font-bold text-white mb-3">Do you take on projects outside of India?</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                Yes. Our registered office is in Ahmedabad but we work with teams across geographies. Time zone overlap and clear communication matter more to us than location.
              </p>
            </motion.div>

            {/* FAQ 2 */}
            <motion.div variants={fadeUp} className="border-l-4 border-white/20 pl-6 hover:border-[#e57cd8] transition-colors duration-300">
              <h3 className="text-2xl font-bold text-white mb-3">How long does a typical services engagement take?</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                Depends entirely on what is being built. A focused NLP integration with clean data can be done in four to six weeks. A full product build with a custom model, a production API, and a user-facing interface takes longer. We scope each engagement individually after understanding what the actual deliverable is.
              </p>
            </motion.div>

            {/* FAQ 3 */}
            <motion.div variants={fadeUp} className="border-l-4 border-white/20 pl-6 hover:border-[#e57cd8] transition-colors duration-300">
              <h3 className="text-2xl font-bold text-white mb-3">Do you do fixed-price projects?</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                For smaller, well-defined pieces of work, yes. For complex AI builds where scope naturally evolves as understanding deepens, we prefer milestone-based structures. We will be upfront about which category your project falls into.
              </p>
            </motion.div>

            {/* FAQ 4 */}
            <motion.div variants={fadeUp} className="border-l-4 border-white/20 pl-6 hover:border-[#e57cd8] transition-colors duration-300">
              <h3 className="text-2xl font-bold text-white mb-3">Can we talk before committing to anything?</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                Yes. That is the whole point. Email us and suggest a time. We do not charge for the first conversation and we do not treat it as a sales call. We treat it as the first thirty minutes of figuring out whether this makes sense.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ==========================================
          DIRECT MESSAGE FORM SECTION
      ========================================== */}
      <section className="py-24 px-6 md:px-16 bg-black/30 relative">
        <motion.div 
          className="max-w-2xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Send a direct message</h2>
            <p className="text-gray-400">Straight to our inbox. No middlemen.</p>
          </div>

          <div className="bg-white/5 border border-white/10 p-8 md:p-10 rounded-3xl shadow-xl">
            {formStatus === 'success' ? (
              // Success State
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                className="flex flex-col items-center justify-center text-center py-12"
              >
                <CheckCircle2 className="w-16 h-16 text-[#e57cd8] mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Message Received</h3>
                <p className="text-gray-300">We will read it and get back to you shortly.</p>
                <button 
                  onClick={() => setFormStatus('idle')}
                  className="mt-8 text-sm text-gray-400 hover:text-white underline transition-colors"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              // Form State
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    required
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#e57cd8] transition-colors"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    required
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#e57cd8] transition-colors"
                    placeholder="jane@company.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">What are you building or dealing with?</label>
                  <textarea 
                    id="message" 
                    rows={4} 
                    required
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#e57cd8] transition-colors resize-none"
                    placeholder="Be direct..."
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={formStatus === 'submitting'}
                  className="w-full bg-[#e57cd8]/20 border border-[#e57cd8] text-[#e57cd8] font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#e57cd8]/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  {formStatus === 'submitting' ? (
                    'Sending...'
                  ) : (
                    <>
                      Send Message
                      <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </section>

    </div>
  );
}