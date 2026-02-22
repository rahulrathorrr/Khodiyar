import { motion } from 'framer-motion';

export default function CookiePolicy() {
  return (
    <div className="bg-[#2c1338] text-white w-full min-h-screen pt-32 pb-24 px-6 md:px-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto bg-black/20 border border-white/10 p-8 md:p-16 rounded-3xl shadow-xl"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Cookie Policy</h1>
        <p className="text-emerald-400 font-mono text-sm mb-10 pb-6 border-b border-white/10">
          Effective Date: [Insert Date] | Last Updated: [Insert Date]
        </p>

        <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
          <p>This Cookie Policy explains how Khodiyar eSolutions Private Limited uses cookies and similar tracking technologies on its website at khodiyaresol.in. It should be read alongside our Privacy Policy, which provides broader context on how we handle personal information.</p>

          <h2 className="text-2xl font-bold text-white pt-6">1. What Are Cookies</h2>
          <p>Cookies are small text files that are placed on your device - computer, tablet, or mobile phone - when you visit a website. They are widely used to make websites work more efficiently, to remember your preferences, and to provide basic analytics information to website operators. Cookies themselves do not contain executable code and cannot access other files on your device.</p>
          <p>Similar technologies include local storage, session storage, and pixel tags, which function in comparable ways and are covered by this policy where applicable.</p>

          <h2 className="text-2xl font-bold text-white pt-6">2. What Cookies We Use and Why</h2>
          <p><strong className="text-white">Strictly Necessary Cookies:</strong> These cookies are required for the website to function correctly. They enable core functionality such as session management, security, and navigation. Without these cookies, the website cannot operate. These cookies do not require your consent because they are technically essential. They are session-based and are deleted when you close your browser.</p>
          <p><strong className="text-white">Functional Cookies:</strong> These cookies allow the website to remember choices you have made, such as your preferred language or region, so that we can provide a more personalised experience on return visits. These cookies are not strictly necessary but improve your experience. They persist for a defined period after your visit.</p>
          <p><strong className="text-white">Analytics Cookies:</strong> We use analytics tools to understand how visitors interact with our website - which pages are visited most frequently, how long visitors spend on each page, where they arrive from, and where they exit. This information helps us improve the structure and content of our website. Analytics data is aggregated and does not identify you personally. We use this data only for internal purposes and do not share it with advertising networks.</p>
          <p>We do not use advertising cookies. We do not place third-party marketing or retargeting cookies on this website.</p>

          <h2 className="text-2xl font-bold text-white pt-6">3. Managing Your Cookie Preferences</h2>
          <p>When you first visit our website, you will be presented with a cookie consent notice that allows you to accept or decline non-essential cookies. You can change your preferences at any time through the cookie settings link available in the footer of this website.</p>
          <p>You can also manage cookies through your browser settings. Most browsers allow you to see what cookies are stored, delete cookies, and block cookies from specific or all websites. Note that blocking all cookies may affect the functionality of some parts of this website. The following links provide guidance on managing cookies in common browsers: Google Chrome, Mozilla Firefox, Safari, and Microsoft Edge - please refer to each browser's own support documentation for the most current instructions.</p>

          <h2 className="text-2xl font-bold text-white pt-6">4. Third-Party Cookies</h2>
          <p>Where we use third-party analytics tools, those providers may set their own cookies subject to their own privacy policies. We configure these tools to anonymise IP addresses and to avoid cross-site tracking. We do not permit third-party providers to use data collected through cookies on our website for their own purposes beyond the analytics service they provide to us.</p>

          <h2 className="text-2xl font-bold text-white pt-6">5. Updates to This Policy</h2>
          <p>We may update this Cookie Policy to reflect changes in technology, regulation, or our use of cookies. The "Last Updated" date at the top of this page will indicate when changes were made. Material changes will be communicated through our website cookie consent mechanism.</p>

          <h2 className="text-2xl font-bold text-white pt-6">6. Contact</h2>
          <p>If you have questions about our use of cookies, please contact us at hello@khodiyaresol.in.</p>
        </div>
      </motion.div>
    </div>
  );
}