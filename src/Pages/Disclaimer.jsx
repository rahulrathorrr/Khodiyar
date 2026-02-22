import { motion } from 'framer-motion';

export default function Disclaimer() {
  return (
    <div className="bg-[#2c1338] text-white w-full min-h-screen pt-32 pb-24 px-6 md:px-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto bg-black/20 border border-white/10 p-8 md:p-16 rounded-3xl shadow-xl"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Disclaimer</h1>
        <p className="text-orange-400 font-mono text-sm mb-10 pb-6 border-b border-white/10">
          Last Updated: [Insert Date]
        </p>

        <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
          <p>The information provided on this website - khodiyaresol.in - is published by Khodiyar eSolutions Private Limited for general informational and promotional purposes only. While we take care to ensure that the content on this website is accurate and current at the time of publication, we make no representations or warranties of any kind - express or implied - regarding the completeness, accuracy, reliability, suitability, or availability of the information, products, services, or related graphics on this website for any purpose.</p>

          <h2 className="text-2xl font-bold text-white pt-6">Product and Service Descriptions</h2>
          <p>The products described on this website - NestDocs, LoopMind, and SentryDesk - are currently in pre-launch or development stages. Features, capabilities, timelines, and availability described or implied on this website are subject to change without notice. Descriptions of intended functionality should not be interpreted as guarantees of performance. Actual capabilities of released software may differ from what is described during the development phase.</p>
          <p>Service descriptions on this website represent the general scope and nature of services we offer. The specific deliverables, timelines, and terms of any services engagement are governed by a separate written agreement with each client and may differ from the general descriptions provided here.</p>

          <h2 className="text-2xl font-bold text-white pt-6">Technical and Operational Content</h2>
          <p>Content published in our blog, articles, or informational sections, including the "Thinkers Log" section, represents the perspectives and experiences of our team at the time of writing. It is intended for general information and discussion purposes only and should not be relied upon as technical advice for any specific project or use case. We recommend independent evaluation by qualified professionals before making technical or business decisions based on any content published on this website.</p>

          <h2 className="text-2xl font-bold text-white pt-6">Third-Party Information</h2>
          <p>This website may reference third-party technologies, tools, platforms, or industry statistics. Such references are for informational context only. We do not endorse or formally affiliate with any third party mentioned unless explicitly stated. We are not responsible for the accuracy of third-party information or for changes in third-party products, services, or policies that may render references on this website outdated or inaccurate.</p>

          <h2 className="text-2xl font-bold text-white pt-6">No Professional Advice</h2>
          <p>Nothing on this website constitutes legal, financial, technical, or professional advice of any kind. The content is provided for general information only. For advice applicable to your specific situation, we recommend you consult appropriately qualified professionals.</p>

          <h2 className="text-2xl font-bold text-white pt-6">Limitation of Liability</h2>
          <p>To the fullest extent permitted by applicable law, Khodiyar eSolutions Private Limited accepts no liability for any loss or damage - direct or indirect, consequential or otherwise - arising from reliance on any information contained on this website, from access to or inability to access this website, or from any use of content downloaded or otherwise obtained from this website.</p>

          <h2 className="text-2xl font-bold text-white pt-6">External Links</h2>
          <p>This website may contain links to external websites not operated or controlled by Khodiyar eSolutions. We provide such links solely for reference and convenience. We do not control, monitor, or endorse the content of external sites and accept no responsibility for them. Clicking on external links is done at your own discretion and risk.</p>

          <h2 className="text-2xl font-bold text-white pt-6">Contact</h2>
          <p>For any questions relating to the content on this website or this Disclaimer, please reach us at hello@khodiyaresol.in or at our registered office: 6th Floor, 611, The Link, Nr. Vijay Cross Road, Navrangpura, Ahmedabad, Gujarat - 380009, India.</p>
        </div>
      </motion.div>
    </div>
  );
}