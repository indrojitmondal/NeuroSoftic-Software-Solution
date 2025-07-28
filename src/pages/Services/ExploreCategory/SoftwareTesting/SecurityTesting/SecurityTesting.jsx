import securityTestingImage from './Images/testing.jpg';

const SecurityTesting = () => {
  return (
    <div className="bg-white py-10 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
      
      <div className="md:hidden space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            Security & Vulnerability Testing
          </h2>
          <p className="text-gray-700 text-lg">
            We help you identify and fix security flaws before hackers can exploit them.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>OWASP-based vulnerability scanning</li>
            <li>Penetration testing simulations</li>
            <li>Access control & authentication checks</li>
            <li>Code review for security loopholes</li>
          </ul>
        </div>
       

        <div className="w-full">
          <img src={securityTestingImage} alt="Security Testing" className="w-full h-auto rounded-xl shadow-md" />
        </div>

        <div className="hidden md:block space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            Security & Vulnerability Testing
          </h2>
          <p className="text-gray-700 text-lg">
            We help you identify and fix security flaws before hackers can exploit them.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>OWASP-based vulnerability scanning</li>
            <li>Penetration testing simulations</li>
            <li>Access control & authentication checks</li>
            <li>Code review for security loopholes</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SecurityTesting;
