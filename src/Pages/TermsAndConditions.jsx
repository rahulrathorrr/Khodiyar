import { motion } from 'framer-motion';

export default function TermsAndConditions() {
  return (
    <div className="bg-[#2c1338] text-white w-full min-h-screen pt-32 pb-24 px-6 md:px-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto bg-black/20 border border-white/10 p-8 md:p-16 rounded-3xl shadow-xl"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Terms of Use</h1>
        <p className="text-blue-400 font-mono text-sm mb-10 pb-6 border-b border-white/10">
          Effective Date: [Insert Date] | Last Updated: [Insert Date]
        </p>

        <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
          <p>These Terms of Use govern your access to and use of the website located at khodiyaresol.in, and any software products, services, or content made available through it, operated by Khodiyar eSolutions Private Limited ("Khodiyar eSolutions", "we", "our", or "us"), a private limited company incorporated under the Companies Act, 2013, with its registered office at 6th Floor, 611, The Link, Nr. Vijay Cross Road, Navrangpura, Ahmedabad, Gujarat - 380009, India.</p>
          <p>By visiting our website or accessing any of our products or services, you agree to these Terms of Use. If you do not agree, please do not use this website or its associated services.</p>

          <h2 className="text-2xl font-bold text-white pt-6">1. Use of This Website</h2>
          <p>You may use this website for lawful purposes only. You agree not to use this website in any manner that violates applicable laws or regulations, that infringes upon the rights of any third party, that is harmful, deceptive, or misleading, or that could damage, disable, or impair the functionality of our website or systems.</p>
          <p>You may not attempt to gain unauthorised access to any part of the website, to any server on which the website is hosted, or to any database or system connected to our website. Automated scraping, crawling, or indexing of our website content without our explicit written permission is not permitted.</p>

          <h2 className="text-2xl font-bold text-white pt-6">2. Intellectual Property</h2>
          <p>All content on this website - including text, graphics, page layouts, product names, descriptions, logos, and any software code displayed or described - is the intellectual property of Khodiyar eSolutions Private Limited or is licensed for our use. This content is protected under applicable intellectual property laws.</p>
          <p>Nothing in these Terms of Use grants you any licence or right to reproduce, distribute, modify, publicly display, or create derivative works from any content on this website without our prior written consent. The product names NestDocs, LoopMind, and SentryDesk are proprietary names of Khodiyar eSolutions Private Limited.</p>

          <h2 className="text-2xl font-bold text-white pt-6">3. Software Products and Early Access Programmes</h2>
          <p>Any access to pre-launch or beta versions of our software products is governed by separate early access or beta participation terms that will be provided to you at the time of acceptance. Participation in a beta programme does not create any obligation on our part to make the product commercially available or to offer you continued access.</p>
          <p>Software products available through our platform are provided subject to separate product-specific terms of service. In the event of conflict between these Terms of Use and product-specific terms, the product-specific terms will govern with respect to that product.</p>

          <h2 className="text-2xl font-bold text-white pt-6">4. Services Engagements</h2>
          <p>Any services engagement entered into between you and Khodiyar eSolutions Private Limited will be governed by a separate written agreement, statement of work, or engagement letter that specifies the scope, deliverables, timelines, fees, and other material terms. These Terms of Use do not constitute a services agreement and do not obligate us to provide any services.</p>

          <h2 className="text-2xl font-bold text-white pt-6">5. Disclaimer of Warranties</h2>
          <p>This website and all content on it are provided "as is" and "as available" without warranties of any kind, whether express or implied. We do not warrant that the website will be available without interruption, that it will be free from errors or security vulnerabilities, or that any information on it is complete, accurate, or current. To the fullest extent permitted by applicable law, we disclaim all warranties including those of merchantability, fitness for a particular purpose, and non-infringement.</p>

          <h2 className="text-2xl font-bold text-white pt-6">6. Limitation of Liability</h2>
          <p>To the maximum extent permitted by applicable law, Khodiyar eSolutions Private Limited, its founders, team members, and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of this website or its content, including but not limited to loss of data, loss of revenue, or loss of business opportunity, even if we have been advised of the possibility of such damages. Our total liability to you for any claim arising out of your use of this website, where liability cannot be entirely excluded, shall not exceed five thousand Indian Rupees (INR 5,000).</p>

          <h2 className="text-2xl font-bold text-white pt-6">7. Third-Party Links</h2>
          <p>This website may contain links to third-party websites or resources. We provide these links as a convenience only and do not control, endorse, or take responsibility for the content, privacy practices, or availability of those external sites. Accessing third-party sites through links on our website is at your own risk.</p>

          <h2 className="text-2xl font-bold text-white pt-6">8. Changes to These Terms</h2>
          <p>We reserve the right to update these Terms of Use at any time. Changes will be effective immediately upon posting to this page with an updated "Last Updated" date. Your continued use of the website following any update constitutes your acceptance of the revised terms.</p>

          <h2 className="text-2xl font-bold text-white pt-6">9. Governing Law and Jurisdiction</h2>
          <p>These Terms of Use shall be governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the competent courts in Ahmedabad, Gujarat, India.</p>

          <h2 className="text-2xl font-bold text-white pt-6">10. Contact</h2>
          <p>If you have questions about these Terms of Use, please contact us at: hello@khodiyaresol.in or at our registered office address - 6th Floor, 611, The Link, Nr. Vijay Cross Road, Navrangpura, Ahmedabad, Gujarat - 380009, India.</p>
        </div>
      </motion.div>
    </div>
  );
}