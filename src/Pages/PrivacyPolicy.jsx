import { motion } from 'framer-motion';

export default function PrivacyPolicy() {
  return (
    <div className="bg-[#2c1338] text-white w-full min-h-screen pt-32 pb-24 px-6 md:px-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto bg-black/20 border border-white/10 p-8 md:p-16 rounded-3xl shadow-xl"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Privacy Policy</h1>
        <p className="text-[#e57cd8] font-mono text-sm mb-10 pb-6 border-b border-white/10">
          Effective Date: [Insert Date] | Last Updated: [Insert Date]
        </p>

        <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
          <p>This Privacy Policy describes how Khodiyar eSolutions Private Limited ("Khodiyar eSolutions", "we", "our", or "us"), incorporated under the Companies Act, 2013, and having its registered office at 6th Floor, 611, The Link, Nr. Vijay Cross Road, Navrangpura, Ahmedabad, Gujarat - 380009, India, collects, uses, stores, and discloses information through its website at khodiyaresol.in and through any services or software products operated by us.</p>
          <p>By accessing or using our website, submitting information to us, or engaging with our services or software products, you acknowledge that you have read, understood, and agree to be bound by the terms of this Privacy Policy.</p>

          <h2 className="text-2xl font-bold text-white pt-6">1. Information We Collect</h2>
          <p>We collect information in the following ways and categories:</p>
          <p><strong className="text-white">1.1 Information You Provide Directly:</strong> When you contact us through our website, apply for early access to any of our software products, engage with our services, or communicate with us by email or other channels, you may provide personal information such as your name, email address, phone number, job title, company name, and details about your use case or project. We collect only the information necessary to respond to your inquiry or process your request.</p>
          <p><strong className="text-white">1.2 Information Collected Automatically:</strong> When you visit our website, we may automatically collect certain technical information, including your IP address, browser type and version, operating system, referring URL, pages visited on our website, time and date of your visit, and session duration. This information is collected through standard server logs and, where applicable, through cookies and similar tracking technologies.</p>
          <p><strong className="text-white">1.3 Information From Third-Party Integrations:</strong> If you connect our software products to third-party services as part of a beta testing or early access programme, we may receive information necessary to establish and maintain that integration. We will describe the specific data involved at the point of connection and will not access data beyond what is necessary for the integration to function.</p>
          <p><strong className="text-white">1.4 Information in Documents Submitted for Processing:</strong> If you submit documents to any of our software products during a beta or testing phase, we may temporarily process the content of those documents for the purpose of providing and improving the service. We do not store document content beyond the period necessary to complete the processing task unless you explicitly instruct us to retain it for review purposes.</p>

          <h2 className="text-2xl font-bold text-white pt-6">2. How We Use the Information We Collect</h2>
          <p>We use the information we collect for the following purposes: to respond to inquiries and communications from website visitors and prospective clients; to process applications for early access to our software products and manage beta testing programmes; to provide, operate, and improve our services and software products; to send you product updates, early access notifications, or relevant communications where you have opted in or where we have a legitimate interest in doing so; to analyse website usage patterns to improve the structure and content of our website; to maintain the security and integrity of our systems; and to comply with applicable legal obligations.</p>
          <p>We do not sell your personal information. We do not use your personal information for targeted advertising. We do not use document content submitted through our software products to train our models without explicit written consent.</p>

          <h2 className="text-2xl font-bold text-white pt-6">3. Legal Basis for Processing</h2>
          <p>We process personal information on the following legal bases: (a) your consent, where you have given us explicit permission to process your data for a specific purpose; (b) the performance of a contract, where processing is necessary to fulfil a services engagement or deliver software access; (c) our legitimate interests, including understanding how our website is used, responding to inquiries, and improving our products and services, where these interests are not overridden by your data protection rights; and (d) compliance with a legal obligation where applicable law requires us to process or retain certain data.</p>

          <h2 className="text-2xl font-bold text-white pt-6">4. Data Sharing and Disclosure</h2>
          <p>We do not sell, rent, or trade your personal information to third parties for their own commercial purposes. We may share your information in the following limited circumstances:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>With cloud infrastructure and software-as-a-service providers who support the operation of our website and products. These providers process data on our behalf under contractual terms that restrict their use of the data and require appropriate security measures.</li>
            <li>With professional advisors such as legal counsel or accountants where necessary and subject to confidentiality obligations.</li>
            <li>With regulatory or law enforcement authorities where we are required to do so under applicable law, or where we believe disclosure is necessary to protect our rights, the safety of users, or the public.</li>
            <li>In the event of a merger, acquisition, or transfer of all or part of our business, in which case the receiving party would be bound by terms consistent with this Privacy Policy.</li>
          </ul>

          <h2 className="text-2xl font-bold text-white pt-6">5. Data Retention</h2>
          <p>We retain personal information for as long as necessary to fulfil the purposes for which it was collected, and for as long as required or permitted by applicable law. Inquiry and communication records are retained for up to twenty-four months unless you ask us to delete them earlier or an ongoing engagement requires longer retention. Website analytics data is retained in aggregated, anonymised form for internal analysis. Document processing data is deleted within the timeframe specified at the point of submission, which will generally be no longer than thirty days from processing completion unless retention is explicitly requested.</p>

          <h2 className="text-2xl font-bold text-white pt-6">6. Your Rights</h2>
          <p>Depending on your jurisdiction, you may have the following rights with respect to your personal information: the right to access the personal information we hold about you; the right to request correction of inaccurate or incomplete information; the right to request deletion of your personal information, subject to legal retention requirements; the right to restrict or object to certain processing; the right to data portability in a machine-readable format where technically feasible; and the right to withdraw consent at any time where processing is based on consent.</p>
          <p>To exercise any of these rights, please contact us at hello@khodiyaresol.in. We will respond within thirty days. We may need to verify your identity before processing your request.</p>

          <h2 className="text-2xl font-bold text-white pt-6">7. Cookies</h2>
          <p>Our website uses cookies and similar tracking technologies. Please refer to our Cookie Policy for a detailed description of the cookies we use, their purpose, and how to manage your preferences.</p>

          <h2 className="text-2xl font-bold text-white pt-6">8. Data Security</h2>
          <p>We implement technically appropriate security measures to protect your personal information against unauthorised access, loss, disclosure, or destruction. Our software products run on cloud infrastructure that supports encryption in transit and at rest, access controls, and logging. However, no method of transmission over the internet or electronic storage is completely secure, and we cannot guarantee absolute security.</p>

          <h2 className="text-2xl font-bold text-white pt-6">9. Children's Privacy</h2>
          <p>Our website and services are not directed at children under the age of eighteen. We do not knowingly collect personal information from children. If we become aware that we have inadvertently collected personal information from a child, we will take steps to delete it promptly.</p>

          <h2 className="text-2xl font-bold text-white pt-6">10. Changes to This Policy</h2>
          <p>We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. When we make material changes, we will update the "Last Updated" date at the top of this page. We encourage you to review this page periodically.</p>

          <h2 className="text-2xl font-bold text-white pt-6">11. Contact for Privacy Matters</h2>
          <p>For any questions, concerns, or requests related to this Privacy Policy or your personal information, please contact: Khodiyar eSolutions Private Limited, 6th Floor, 611, The Link, Nr. Vijay Cross Road, Navrangpura, Ahmedabad, Gujarat - 380009, India. Email: hello@khodiyaresol.in</p>
        </div>
      </motion.div>
    </div>
  );
}