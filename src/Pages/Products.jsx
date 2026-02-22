import { motion } from 'framer-motion';

export default function Products() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="bg-[#2c1338] text-white w-full overflow-hidden min-h-screen">
      
      {/* ==========================================
          PAGE INTRO SECTION
      ========================================== */}
      <section className="relative pt-24 pb-16 px-6 md:px-16 flex flex-col justify-center border-b border-white/10">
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
          <h1 className="text-5xl md:text-7xl font-bold mb-8">Products</h1>
          <div className="text-lg md:text-xl text-gray-300 space-y-6 max-w-4xl">
            <p className="font-bold text-white text-2xl md:text-3xl mb-4">
              Three products. All in build. None of them generic.
            </p>
            <p>
              These are not side projects. Every product listed here was started because we kept running into the same wall -either personally, through conversations with founders, or through close observation of how teams actually operate. Each one is being built with a specific user and a specific problem in mind.
            </p>
            <p>
              They are not launched yet. Early access slots are limited and reserved for people who want to shape what these products become, not just consume them. If one of these matches something you are dealing with right now, scroll to the bottom of this page and get in touch before the waitlist fills up.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ==========================================
          PRODUCT 1: NestDocs (Text Left, Anim Right)
      ========================================== */}
      <section className="py-16 px-6 md:px-16 bg-[#2c1338] border-b border-white/5">
        <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
          
          <motion.div className="lg:w-[55%] space-y-8" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}>
            <div className="border-l-4 border-[#e57cd8] pl-4 mb-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-1">NestDocs</h2>
              <p className="text-[#e57cd8] text-sm md:text-base font-mono">AI Document Intelligence Platform -Pre-Launch / Early Access</p>
            </div>
            
            <h3 className="text-2xl font-bold text-white">Your documents have data in them. Getting it out should not require a team.</h3>
            
            <div className="space-y-4 text-gray-300 text-base md:text-lg">
              <p>Every business runs on documents. Purchase orders, invoices, identity records, onboarding forms, contracts, scanned certificates -the list never ends. And in most organisations, a human being is sitting somewhere, reading each one, manually copying information into a system that should already have it.</p>
              <p>NestDocs is an AI-powered document intelligence platform that reads, understands, and extracts structured data from virtually any document type -then delivers it in clean, machine-readable format through a simple API. No template setup. No rule-based configuration for every new layout. The system learns the structure as it reads.</p>
              
              <h4 className="text-xl font-bold text-white pt-2">What it actually does</h4>
              <p>You send NestDocs a document -a scanned PDF, a mobile photo, a structured upload -and it returns a structured JSON payload containing every meaningful field it identifies, with a confidence score attached to each one. It handles layout variation, handwriting, mixed-language content, and degraded scan quality without breaking.</p>
              <p>For documents where confidence drops below a threshold you configure, it flags the result for human review through a clean dashboard. Your team only looks at the edge cases, not the full pile.</p>

              <h4 className="text-xl font-bold text-white pt-2">Built for these workflows</h4>
              <p>KYC and digital onboarding pipelines where document volume is high and turnaround time matters. Procurement and accounts payable teams that process hundreds of vendor invoices in different formats every week. HR operations where employee documents, certifications, and ID proofs need to be verified and filed efficiently. Logistics and compliance teams managing permits, waybills, and regulatory filings.</p>

              <h4 className="text-xl font-bold text-white pt-2">What is under the hood</h4>
              <p>NestDocs is built on a multi-stage pipeline combining computer vision for layout parsing, OCR with post-correction logic, and a fine-tuned extraction model trained on domain-specific document structures. The entire system runs on scalable cloud infrastructure, processes each document as an isolated job, and is built for high concurrency from day one. The API is REST-based, documented, and designed to drop into your existing stack without a six-week integration project.</p>

              <h4 className="text-xl font-bold text-white pt-2">Where it stands right now</h4>
              <p>Active development. Core extraction engine is operational and running against a test dataset. API schema is finalised. Dashboard UI is in design. We are accepting a limited number of design partners for private beta access -teams who will use real documents and give us detailed feedback in exchange for early access and preferential pricing at launch.</p>
            </div>
          </motion.div>

          {/* Compact Animation Box */}
          <motion.div className="lg:w-[45%] w-full h-[350px] bg-black/40 border border-white/10 rounded-2xl relative overflow-hidden flex items-center justify-center" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <div className="w-48 h-64 bg-white/5 border border-white/20 rounded-lg p-4 relative">
              <div className="w-1/2 h-2 bg-white/20 rounded mb-4"></div>
              <div className="w-full h-2 bg-white/10 rounded mb-2"></div>
              <div className="w-5/6 h-2 bg-white/10 rounded mb-2"></div>
              <div className="w-full h-2 bg-white/10 rounded mb-2"></div>
              <div className="w-4/6 h-2 bg-white/10 rounded mb-6"></div>
              <div className="w-full h-16 bg-white/5 border border-white/10 rounded"></div>
              
              {/* Scanner Line */}
              <motion.div 
                animate={{ y: [0, 220, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 left-0 w-full h-1 bg-[#e57cd8] shadow-[0_0_15px_#e57cd8]"
              />
            </div>
          </motion.div>

        </div>
      </section>

      {/* ==========================================
          PRODUCT 2: LoopMind (Anim Left, Text Right)
      ========================================== */}
      <section className="py-16 px-6 md:px-16 bg-black/20 border-b border-white/5">
        <div className="w-full max-w-7xl mx-auto flex flex-col-reverse lg:flex-row gap-12 items-center">
          
          {/* Compact Animation Box */}
          <motion.div className="lg:w-[45%] w-full h-[350px] bg-[#2c1338]/40 border border-[#e57cd8]/20 rounded-2xl relative flex items-center justify-center overflow-hidden" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <svg className="absolute w-full h-full opacity-30" viewBox="0 0 100 100" preserveAspectRatio="none">
              <motion.path d="M 20 50 Q 50 20 80 50" stroke="#e57cd8" strokeWidth="0.5" fill="transparent" strokeDasharray="4,4" animate={{ strokeDashoffset: [0, -50] }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }}/>
              <motion.path d="M 20 50 Q 50 80 80 50" stroke="#e57cd8" strokeWidth="0.5" fill="transparent" strokeDasharray="4,4" animate={{ strokeDashoffset: [0, 50] }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }}/>
            </svg>
            <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }} className="w-14 h-14 bg-[#e57cd8]/20 border-2 border-[#e57cd8] rounded-full z-10 flex items-center justify-center shadow-[0_0_20px_#e57cd8] absolute left-1/4"/>
            <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, delay: 1, repeat: Infinity }} className="w-16 h-16 bg-white/10 border-2 border-white/30 rounded-lg z-10 absolute flex items-center justify-center right-1/4"/>
          </motion.div>

          <motion.div className="lg:w-[55%] space-y-8" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}>
            <div className="border-l-4 border-blue-400 pl-4 mb-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-1">LoopMind</h2>
              <p className="text-blue-400 text-sm md:text-base font-mono">LLM-Powered Workflow Automation Platform -In Development</p>
            </div>
            
            <h3 className="text-2xl font-bold text-white">Your team follows the same steps every single day. LoopMind handles the loop.</h3>
            
            <div className="space-y-4 text-gray-300 text-base md:text-lg">
              <p>Workflows are how organisations get work done. But most workflows are not designed -they just accumulate. A task gets assigned in one tool, updated in another, escalated via email, and tracked in a spreadsheet nobody fully trusts. What should be a clean sequence of steps becomes a chain of context switches and manual handoffs.</p>
              <p>LoopMind is a workflow automation platform that uses large language models to understand what needs to happen next in a process, decide who or what should handle it, and take action -without needing a human to translate intent into instruction at every step.</p>
              
              <h4 className="text-xl font-bold text-white pt-2">The difference between LoopMind and a regular automation tool</h4>
              <p>Standard automation tools are rule-based. You define triggers, conditions, and actions in advance. They work well for highly predictable workflows. But the moment something falls outside the predefined path, the automation fails or stalls and a human has to step in.</p>
              <p>LoopMind handles the variation. Because the decision layer is powered by a language model rather than rigid if-else logic, it can interpret ambiguous inputs, handle incomplete information, and route intelligently based on context. You describe what a workflow is supposed to accomplish. LoopMind figures out how to make each instance of it work, even when the inputs are messy.</p>

              <h4 className="text-xl font-bold text-white pt-2">What kinds of workflows does it handle</h4>
              <p>Client onboarding sequences that vary by client type, contract size, and geography. Internal approval chains where the right approver depends on context rather than a fixed rule. Content moderation and review workflows where each item needs to be classified and routed based on its content. Support and issue escalation processes where urgency, category, and customer history all influence next steps.</p>

              <h4 className="text-xl font-bold text-white pt-2">Integration and deployment</h4>
              <p>LoopMind connects to your existing tools through a growing library of pre-built integrations and a webhook/API layer for custom connections. It does not require replacing your current stack. It sits on top, adds the intelligence layer, and passes outputs back to wherever your team is already working. Deployment is cloud-native and designed for multi-tenant operation from the start.</p>

              <h4 className="text-xl font-bold text-white pt-2">Current status</h4>
              <p>The core workflow engine is in active build. The LLM integration layer is functional and being tested against real-world workflow scenarios. We are working with a small group of advisors from operations-heavy startups to refine the product logic before we open access more broadly. If you run a team that has automation on the roadmap but has not found the right tool yet, this conversation is worth having now.</p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ==========================================
          PRODUCT 3: SentryDesk (Text Left, Anim Right)
      ========================================== */}
      <section className="py-16 px-6 md:px-16 bg-[#2c1338] border-b border-white/5">
        <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
          
          <motion.div className="lg:w-[55%] space-y-8" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}>
            <div className="border-l-4 border-emerald-400 pl-4 mb-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-1">SentryDesk</h2>
              <p className="text-emerald-400 text-sm md:text-base font-mono">AI-First Support Intelligence System -Pre-Beta</p>
            </div>
            
            <h3 className="text-2xl font-bold text-white">Your support queue is not a pile. SentryDesk treats it like a signal.</h3>
            
            <div className="space-y-4 text-gray-300 text-base md:text-lg">
              <p>Customer support is a data problem disguised as a people problem. Thousands of incoming tickets, each containing clues about product issues, user confusion, unmet expectations, and recurring failure patterns -and in most teams, that signal is buried under the pressure of just closing the queue.</p>
              <p>SentryDesk is an AI-first support intelligence system that does two things simultaneously. It helps your support team respond faster and more accurately by generating contextual draft responses and routing tickets to the right person immediately. And it surfaces the patterns hiding in your incoming volume so your product and ops teams can fix the root causes, not just the symptoms.</p>
              
              <h4 className="text-xl font-bold text-white pt-2">Ticket intake and routing</h4>
              <p>Every incoming ticket is read, classified, and scored by SentryDesk before a human ever touches it. It determines the issue category, the urgency level, the customer context if integrated with your CRM, and the most appropriate handler -whether that is a specific team member, a department, or an automated response for known issue types. This happens in seconds, not minutes.</p>

              <h4 className="text-xl font-bold text-white pt-2">Draft response generation</h4>
              <p>For high-confidence, well-understood issue types, SentryDesk generates a complete draft response that your agent can review, edit if needed, and send. For complex or novel issues, it pulls relevant historical context and similar resolved tickets to give the agent a faster starting point. The agent stays in control. The AI does the heavy lifting on information retrieval and first draft.</p>

              <h4 className="text-xl font-bold text-white pt-2">Pattern intelligence and reporting</h4>
              <p>At the aggregate level, SentryDesk continuously analyses your incoming ticket data to surface emerging issue clusters, track resolution time by category, and flag product areas generating disproportionate support load. This is the layer most support tools skip. Closing tickets faster matters. Understanding why they are opening in the first place matters more.</p>

              <h4 className="text-xl font-bold text-white pt-2">Where the build is right now</h4>
              <p>The ticket classification and routing engine is built and being refined. The draft response generator is functional on common issue types. The pattern reporting layer is in active development. We are running a pre-beta with a small number of SaaS teams and gathering data on accuracy and workflow fit. Beta access applications are open for product teams with at least a moderate volume of incoming support tickets.</p>
            </div>
          </motion.div>

          {/* Compact Animation Box */}
          <motion.div className="lg:w-[45%] w-full h-[350px] bg-black/40 border border-white/10 rounded-2xl relative flex flex-col items-center justify-center overflow-hidden" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <motion.div 
              animate={{ y: [-50, 50], opacity: [0, 1, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeIn" }}
              className="absolute top-8 w-40 h-14 bg-white/10 border border-emerald-400/30 rounded-lg flex items-center px-4"
            >
              <div className="w-6 h-6 rounded-full bg-emerald-400/50 mr-3"></div>
              <div className="flex flex-col gap-1.5 w-full">
                <div className="w-full h-1.5 bg-white/20 rounded"></div>
                <div className="w-2/3 h-1.5 bg-white/20 rounded"></div>
              </div>
            </motion.div>
            
            <div className="mt-28 w-full flex justify-center gap-6">
              <div className="w-24 h-32 border-2 border-dashed border-[#e57cd8]/50 rounded-xl flex items-end p-1.5 bg-[#e57cd8]/5">
                <motion.div animate={{ height: ["20%", "65%"] }} transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }} className="w-full bg-[#e57cd8]/70 rounded-lg"></motion.div>
              </div>
              <div className="w-24 h-32 border-2 border-dashed border-emerald-400/50 rounded-xl flex items-end p-1.5 bg-emerald-400/5">
                <motion.div animate={{ height: ["40%", "85%"] }} transition={{ duration: 2.5, repeat: Infinity, repeatType: "reverse", delay: 0.5 }} className="w-full bg-emerald-400/70 rounded-lg"></motion.div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

    </div>
  );
}