import { motion } from 'framer-motion';

export default function Services() {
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
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Services</h1>
          
          <div className="text-base md:text-lg text-gray-300 space-y-5 max-w-4xl">
            <p className="font-bold text-white text-xl md:text-2xl mb-2">
              What we offer to teams who need AI built into their stack -now, not eventually.
            </p>
            <p>
              These are not consulting packages. We are not going to spend eight weeks writing a strategy document and handing you a slide deck. What we offer is design, development, and deployment of real AI systems -the kind that run in production, handle real user load, and produce measurable outcomes.
            </p>
            <p>
              We work with early-stage product teams, growing startups, and technical founders who know what they want to build but need people who can actually build it alongside them. We embed, we deliver, and we document everything so your team can own it after.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ==========================================
          SERVICE 1
      ========================================== */}
      <section className="py-16 px-6 md:px-16 bg-[#2c1338] border-b border-white/5">
        <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
          
          <motion.div className="lg:w-[55%] space-y-6" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}>
            <div className="border-l-4 border-[#e57cd8] pl-4 mb-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-1">Custom AI Model Development</h2>
              <p className="text-[#e57cd8] text-sm md:text-base font-mono">From problem definition to deployed, production-ready model</p>
            </div>
            
            <div className="space-y-4 text-gray-300 text-base md:text-lg">
              <p>Off-the-shelf models are good starting points. They are not always the right ending points. When your use case involves specific data, unusual inputs, domain-specific language, or tight accuracy requirements, a general-purpose model will either underperform or require so much prompt engineering that you are basically building a model on top of a model.</p>
              <p>We build custom machine learning models from scratch or through fine-tuning of foundation models, depending on what the problem actually calls for. We handle the full cycle -problem framing, data assessment, architecture selection, training, evaluation, iteration, and deployment to a scalable inference endpoint. We do not drop a model in a notebook and call it done. The deliverable is a running system with monitoring, documentation, and a clear path for ongoing improvement.</p>
              
              <h4 className="text-xl font-bold text-white pt-2">Where this fits</h4>
              <p>Classification systems for domain-specific content. Prediction models for operational metrics and demand signals. Recommendation engines tuned to specific product catalogues or user behaviour patterns. Anomaly detection systems for fraud, quality control, or infrastructure monitoring. Entity extraction models trained on specialised corpora. The starting point is your problem, not a preselected toolkit.</p>

              <h4 className="text-xl font-bold text-white pt-2">How we work on this</h4>
              <p>We start by looking at your data -its volume, quality, format, and label availability. That assessment determines the approach. If you have labelled data and a clear task, we move into model selection and fine-tuning. If the data is sparse or unlabelled, we design a data strategy alongside the model strategy. Training runs on scalable cloud infrastructure and you retain full ownership of the model weights and training pipeline.</p>
            </div>
          </motion.div>

          <motion.div className="lg:w-[45%] w-full h-[350px] relative rounded-2xl overflow-hidden shadow-2xl border border-white/10" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <div className="absolute inset-0 bg-[#e57cd8] mix-blend-overlay opacity-20"></div>
            <img src="https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=2070&auto=format&fit=crop" alt="Custom AI Model Development" className="w-full h-full object-cover grayscale" />
          </motion.div>

        </div>
      </section>

      {/* ==========================================
          SERVICE 2
      ========================================== */}
      <section className="py-16 px-6 md:px-16 bg-black/20 border-b border-white/5">
        <div className="w-full max-w-7xl mx-auto flex flex-col-reverse lg:flex-row gap-12 items-center">
          
          <motion.div className="lg:w-[45%] w-full h-[350px] relative rounded-2xl overflow-hidden shadow-2xl border border-blue-400/20" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <div className="absolute inset-0 bg-blue-500 mix-blend-overlay opacity-20"></div>
            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" alt="NLP and Text Intelligence" className="w-full h-full object-cover grayscale" />
          </motion.div>

          <motion.div className="lg:w-[55%] space-y-6" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}>
            <div className="border-l-4 border-blue-400 pl-4 mb-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-1">NLP and Text Intelligence Solutions</h2>
              <p className="text-blue-400 text-sm md:text-base font-mono">Making sense of language at the scale your product runs at</p>
            </div>
            
            <div className="space-y-4 text-gray-300 text-base md:text-lg">
              <p>Text is everywhere. Product reviews, customer emails, support tickets, contracts, research papers, user feedback, chat transcripts. Almost every digital product is drowning in language-based data that is either being ignored or processed by someone manually. Natural language processing changes that.</p>
              <p>We build NLP systems that read, classify, summarise, extract, translate, and generate text based on the requirements of your specific use case. These are not ChatGPT wrappers. They are purpose-built pipelines that are tuned, tested, and integrated into the places where that intelligence is actually needed.</p>
              
              <h4 className="text-xl font-bold text-white pt-2">What we have built and are building in this space</h4>
              <p>Automated document summarisation for high-volume reading workflows. Named entity recognition pipelines for legal, medical, and financial text. Semantic search systems that retrieve by meaning rather than keyword match. Sentiment and intent analysis for customer feedback aggregation. Multilingual text processing with support for regional language inputs. Text classification systems for content routing, moderation, and tagging.</p>

              <h4 className="text-xl font-bold text-white pt-2">Deployment and integration</h4>
              <p>Every NLP system we build is delivered as a callable API endpoint or embedded SDK depending on how it needs to be consumed. We provide thorough documentation, latency benchmarks, and accuracy metrics against your evaluation dataset. We also design for graceful degradation -if the model hits low confidence on an input, it flags it rather than guessing and moving on.</p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ==========================================
          SERVICE 3
      ========================================== */}
      <section className="py-16 px-6 md:px-16 bg-[#2c1338] border-b border-white/5">
        <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
          
          <motion.div className="lg:w-[55%] space-y-6" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}>
            <div className="border-l-4 border-emerald-400 pl-4 mb-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-1">AI-Integrated Web and Mobile Applications</h2>
              <p className="text-emerald-400 text-sm md:text-base font-mono">Full product builds where AI is part of the architecture, not an afterthought</p>
            </div>
            
            <div className="space-y-4 text-gray-300 text-base md:text-lg">
              <p>There is a version of AI integration where a button in the UI calls a third-party API and displays the result. That is fine for demos. It is not fine for products. When AI is a core part of your product's value, it needs to be woven into the architecture -the data flows, the backend logic, the response handling, and the user experience all need to account for the way AI systems behave.</p>
              <p>We build web and mobile applications where the AI layer is not bolted on -it is designed in from the start. That means the prompting logic, the model calls, the fallback handling, the latency management, and the way results are surfaced to users are all part of the product design, not an afterthought.</p>
              
              <h4 className="text-xl font-bold text-white pt-2">The full stack we work with</h4>
              <p>Backend development in Python and Node.js with REST and GraphQL APIs. Frontend development in React and React Native for web and cross-platform mobile. Cloud-native deployment on scalable infrastructure with auto-scaling, load balancing, and monitored uptime. Model integration via API with managed caching and retry logic to keep user experience consistent. Database design for applications that need to store, retrieve, and learn from user interaction data.</p>

              <h4 className="text-xl font-bold text-white pt-2">What kinds of products we help build</h4>
              <p>AI-powered productivity tools where users interact with a system that learns their preferences over time. Marketplace platforms that use ML to match supply and demand intelligently. SaaS products where automation is a core feature, not a future roadmap item. Internal tools that replace manual workflows with AI-driven processing and decision support.</p>
            </div>
          </motion.div>

          <motion.div className="lg:w-[45%] w-full h-[350px] relative rounded-2xl overflow-hidden shadow-2xl border border-emerald-400/20" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <div className="absolute inset-0 bg-emerald-500 mix-blend-overlay opacity-20"></div>
            <img src="https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2064&auto=format&fit=crop" alt="Web and Mobile Applications" className="w-full h-full object-cover grayscale" />
          </motion.div>

        </div>
      </section>

      {/* ==========================================
          SERVICE 4
      ========================================== */}
      <section className="py-16 px-6 md:px-16 bg-black/20 border-b border-white/5">
        <div className="w-full max-w-7xl mx-auto flex flex-col-reverse lg:flex-row gap-12 items-center">
          
          <motion.div className="lg:w-[45%] w-full h-[350px] relative rounded-2xl overflow-hidden shadow-2xl border border-orange-400/20" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <div className="absolute inset-0 bg-orange-500 mix-blend-overlay opacity-20"></div>
            <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2034&auto=format&fit=crop" alt="Data Pipeline Engineering" className="w-full h-full object-cover grayscale" />
          </motion.div>

          <motion.div className="lg:w-[55%] space-y-6" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}>
            <div className="border-l-4 border-orange-400 pl-4 mb-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-1">Intelligent Data Pipeline Engineering</h2>
              <p className="text-orange-400 text-sm md:text-base font-mono">Getting your data from wherever it is to wherever your AI needs it</p>
            </div>
            
            <div className="space-y-4 text-gray-300 text-base md:text-lg">
              <p>AI is only as good as the data it runs on. That is not a cliche -it is an engineering constraint that kills more AI projects than bad model selection does. Bad pipelines, slow pipelines, broken pipelines, inconsistent schemas, siloed sources -these are the problems that stop AI from reaching production and keep it stuck in prototype.</p>
              <p>We design and build intelligent data pipelines that pull from multiple sources, clean and normalise in transit, and deliver structured, reliable data to wherever it needs to go -model training runs, inference endpoints, analytics dashboards, or downstream applications.</p>
              
              <h4 className="text-xl font-bold text-white pt-2">What we handle in a pipeline build</h4>
              <p>Ingestion from structured sources such as databases and spreadsheets, semi-structured sources such as JSON and XML feeds, and unstructured sources such as raw documents and email archives. Cleaning logic to handle missing values, format inconsistencies, duplicate records, and encoding issues. Transformation and normalisation to bring data into a consistent schema across sources. Orchestration scheduling so pipelines run on the cadence your application needs. Monitoring and alerting so that when something upstream breaks, you know about it before your downstream systems notice.</p>

              <h4 className="text-xl font-bold text-white pt-2">Storage and serving architecture</h4>
              <p>We design the storage layer based on how the data will be used -whether that is a vector database for semantic retrieval, a feature store for ML model inputs, a data warehouse for analytics, or a combination of multiple stores for different consumption patterns. Every pipeline we build is documented at the schema level and monitored at the job level.</p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ==========================================
          SERVICE 5
      ========================================== */}
      <section className="py-16 px-6 md:px-16 bg-[#2c1338] border-b border-white/5">
        <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
          
          <motion.div className="lg:w-[55%] space-y-6" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}>
            <div className="border-l-4 border-purple-400 pl-4 mb-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-1">Conversational AI and Intelligent Chatbot Systems</h2>
              <p className="text-purple-400 text-sm md:text-base font-mono">Chatbots that understand what was actually asked -not just what was typed</p>
            </div>
            
            <div className="space-y-4 text-gray-300 text-base md:text-lg">
              <p>The bar for conversational AI has moved. Users no longer tolerate systems that fail on typos, break on unanticipated phrasing, or respond to "I want to cancel my subscription" with a link to the pricing page. The expectation is now a system that understands the intent, has access to the right context, and responds in a way that is genuinely helpful.</p>
              <p>We build conversational AI systems that meet that bar. These are not chatbot builders or drag-and-drop flow tools. They are purpose-designed conversational systems built on language model backends with retrieval-augmented context, session state management, guardrails, and escalation paths to human agents when needed.</p>
              
              <h4 className="text-xl font-bold text-white pt-2">Where these systems get deployed</h4>
              <p>Customer support interfaces where the system handles tier-one queries and routes everything else to the right human with full context. Internal knowledge assistant systems where employees can ask questions and get answers drawn from your actual internal documentation, policies, and product knowledge. Lead qualification flows for sales teams where the AI does the initial discovery and hands off warm leads with a summary of what the prospect is looking for. Onboarding guides for SaaS products where new users are walked through setup and configuration through conversation rather than static documentation.</p>

              <h4 className="text-xl font-bold text-white pt-2">What makes a conversational system actually work</h4>
              <p>The quality of the context the model has access to. The precision of the intent classification. The robustness of the fallback and escalation design. The quality of the evaluation against real user inputs before launch. We focus on all four. We do not consider a conversational AI system done until it has been tested against realistic, adversarial, and edge-case inputs -because that is what real users send.</p>
            </div>
          </motion.div>

          <motion.div className="lg:w-[45%] w-full h-[350px] relative rounded-2xl overflow-hidden shadow-2xl border border-purple-400/20" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <div className="absolute inset-0 bg-purple-500 mix-blend-overlay opacity-20"></div>
            <img src="https://images.unsplash.com/photo-1633412802994-5c058f151b66?q=80&w=2070&auto=format&fit=crop" alt="Conversational AI" className="w-full h-full object-cover grayscale" />
          </motion.div>

        </div>
      </section>

    </div>
  );
}