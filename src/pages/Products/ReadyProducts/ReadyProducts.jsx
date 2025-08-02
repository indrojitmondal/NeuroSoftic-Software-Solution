import React from "react";

const demoData = [
  {
    category: "E-Commerce Demos",
    demos: [
      "https://ecom1.creativedesign.com.bd",
      "https://ecom2.creativedesign.com.bd",
      "https://ecom3.creativedesign.com.bd",
      "https://ecom4.creativedesign.com.bd",
      "https://ecom5.creativedesign.com.bd",
      "https://ecom6.creativedesign.com.bd",
      "https://ecom7.creativedesign.com.bd",
      "https://ecom8.creativedesign.com.bd",
      "https://ecom9.creativedesign.com.bd",
      "https://ecom10.creativedesign.com.bd",
      "https://ecom11.creativedesign.com.bd",
      "https://ecom12.creativedesign.com.bd",
      "https://ecom13.creativedesign.com.bd",
      "https://ishop-v5.cholobangla.com",
      "https://agri-wealth.bugfinder.app",
      "https://agri-wealth.bugfinder.app/home-02",
      "https://shopo-ecom.vercel.app",
      "https://yoori.spagreen.net",
      "https://amazcart.ischooll.com",
      "https://demo.websolutionus.com/topcommerce",
      "https://angular.pixelstrap.net/fastkart-rest/?theme=paris",
      "https://organis.themeposh.net",
    ],
   
      appDemos: [
      "https://ecom2.creativedesign.com.bd/app.apk",
      "https://ecom3.creativedesign.com.bd/app.apk",
    ],
  },
  {
    category: "Newspaper Demos",
    demos: [
      "https://news4.creativedesign.com.bd",
      "https://news1.creativedesign.com.bd",
      "https://news2.creativedesign.com.bd",
      "https://news3.creativedesign.com.bd",
      "https://news5.creativedesign.com.bd",
    ],
    appDemos: [
      "https://news4.creativedesign.com.bd/app.apk",
      "https://news2.creativedesign.com.bd/app.apk",
    ],
  },
  {
    category: "Courier Website Demos",
    demos: ["https://courier1.creativedesign.com.bd", "https://courier2.creativedesign.com.bd"],
    loginLink: "https://courier1.creativedesign.com.bd/login",
    credentials: [
      { user: "info@creativedesign.com.bd", pass: "12345678", role: "Admin" },
      { user: "merchant@creativedesign.com.bd", pass: "12345678", role: "Merchant" },
      { user: "deliveryman@creativedesign.com.bd", pass: "12345678", role: "Rider" },
    ],
  },
  {
    category: "POS Software Demos",
    demos: ["https://pos1.creativedesign.com.bd", "https://pos2.creativedesign.com.bd", "https://pos3.creativedesign.com.bd"],
    appDemo: "https://pos1.creativedesign.com.bd/app.apk",
    credentials: [{ user: "info@creativedesign.com.bd", pass: "12345678", role: "User" }],
  },
  {
    category: "School Management Software",
    demos: ["https://school1.creativedesign.com.bd", "https://school2.creativedesign.com.bd"],
    appDemo: "https://school1.creativedesign.com.bd/app.apk",
    loginLink: "https://school1.creativedesign.com.bd/authentication",
    credentials: [
      { user: "info@creativedesign.com.bd", pass: "12345678", role: "Admin" },
      { user: "ST303", pass: "12345678", role: "Student" },
    ],
    extraLinks: [
      {
        label: "Admit Card Download",
        url: "https://school1.creativedesign.com.bd/demo/admit_card",
        admissionId: "125684",
      },
      {
        label: "Result Check",
        url: "https://school2.creativedesign.com.bd/demo/exam_results",
        admissionId: "125684",
      },
      {
        label: "Certificate Download",
        url: "https://school1.creativedesign.com.bd/demo/certificates",
        admissionId: "125684",
      },
    ],
  },
  {
    category: "NGO Website Demos",
    demos: ["https://ngo1.creativedesign.com.bd", "https://ngo2.creativedesign.com.bd"],
  },
  {
    category: "Union Parishad Website Demo",
    demos: ["https://union.creativedesign.com.bd"],
  },
  {
    category: "E-Paper Demos",
    demos: ["https://epaper1.creativedesign.com.bd", "https://epaper2.creativedesign.com.bd"],
  },
  {
    category: "Diagnostic Software Demo",
    demo: "https://lab.creativedesign.com.bd",
    credentials: [{ user: "info@creativedesign.com.bd", pass: "12345678" }],
  },
  {
    category: "Loan Management Software",
    demo: "https://loan.creativedesign.com.bd",
    credentials: [{ user: "info@creativedesign.com.bd", pass: "12345678" }],
  },
  {
    category: "ERP and CRM",
    demos: ["https://crm.creativedesign.com.bd", "https://erp.creativedesign.com.bd"],
    credentials: [{ user: "info@creativedesign.com.bd", pass: "12345678" }],
  },
  {
    category: "Pharmacy Software Demo",
    adminLogin: "https://demopharma.ayaantec.com/login",
    credentials: [{ user: "admin@ayaantec.com", pass: "123456" }],
  },
  {
    category: "ISP Billing Demo",
    demo: "https://isp.creativedesign.com.bd",
    credentials: [
      { user: "info@creativedesign.com.bd", pass: "12345678", role: "Admin" },
      { user: "user@creativedesign.com.bd", pass: "12345678", role: "User" },
    ],
  },
  {
    category: "Course Selling Demo",
    demo: "https://course1.creativedesign.com.bd",
    adminLogin: "https://course1.creativedesign.com.bd/admin",
    credentials: [
      { user: "info@creativedesign.com.bd", pass: "12345678", role: "Admin" },
      { user: "user@creativedesign.com.bd", pass: "12345678", role: "User" },
    ],
  },
  {
    category: "Investment Sites Demo",
    demos: ["https://bullion.bugfinder.app", "https://script.viserlab.com/hyporise"],
  },
  {
    category: "Business Listing Demo",
    demo: "https://demo.creativeitem.com/atlas-laravel",
  },
  {
    category: "Classified Site Demo",
    demo: "https://demo.laraclassifier.com",
  },
  {
    category: "Online Bus Ticket Booking Demo",
    demos: ["http://flutter.classicitltd.com", "https://script.viserlab.com/viserbus"],
  },
  {
    category: "Freelancing Marketplace Demo",
    demo: "https://script.viserlab.com/olance",
  },
  {
    category: "Social Media Demo",
    demo: "https://demo.wowonder.com/register",
  },
  {
    category: "Blood Bank Demo",
    demo: "https://script.viserlab.com/bloodlab",
  },
  {
    category: "SMS Gateway Demo",
    demo: "https://script.viserlab.com/smslab/admin",
  },
  {
    category: "SMM Panel Demo",
    demo: "https://script.viserlab.com/smmlab/demo/",
  },
  {
    category: "IT Company Demo",
    demo: "https://it.creativedesign.com.bd",
  },
  {
    category: "Portfolio Demo",
    demo: "https://portfolio.creativedesign.com.bd",
  },
  {
    category: "Ecommerce Website Admin Demo",
    demos: ["https://ecommerce2.creativedesign.com.bd/mypanel", "https://ecommerce3.creativedesign.com.bd/mypanel"],
    credentials: [{ user: "info@creativedesign.com.bd", pass: "12345678" }],
  },
];

const ReadyProducts = () => {
  return (
    <div className="max-w-7xl mx-auto p-8 bg-gradient-to-tr from-indigo-50 to-white min-h-screen">
      <h1 className="text-4xl font-extrabold text-center mb-12 text-indigo-900 tracking-wide drop-shadow-md">
        Ready Product Demos & Credentials
      </h1>

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {demoData.map((category, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl shadow-lg border border-indigo-200 hover:shadow-2xl transition-shadow duration-300 p-6 flex flex-col"
          >
            <h2 className="text-2xl font-bold text-indigo-700 mb-4 border-b border-indigo-300 pb-2 flex items-center gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-indigo-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-3-3v6m-6 3a9 9 0 1118 0 9 9 0 01-18 0z" />
              </svg>
              {category.category}
            </h2>

            {category.demos && category.demos.length > 0 && (
              <section className="mb-5">
                <h3 className="font-semibold text-indigo-600 mb-2">Demo Links:</h3>
                <div className="max-h-36 overflow-y-auto pr-2 space-y-1">
                  {category.demos.map((link, i) => (
                    <a
                      key={i}
                      href={link}
                      target="_blank"
                      rel="noreferrer"
                      className="block text-blue-700 hover:underline break-words truncate"
                      title={link}
                    >
                      {link}
                    </a>
                  ))}
                </div>
              </section>
            )}

            {category.demo && (
              <section className="mb-5">
                <h3 className="font-semibold text-indigo-600 mb-1">Demo Link:</h3>
                <a
                  href={category.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-700 hover:underline break-words"
                  title={category.demo}
                >
                  {category.demo}
                </a>
              </section>
            )}

            {category.landingPage && (
              <section className="mb-5">
                <h3 className="font-semibold text-indigo-600 mb-1">Landing Page Demo:</h3>
                <a
                  href={category.landingPage}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-700 hover:underline break-words"
                  title={category.landingPage}
                >
                  {category.landingPage}
                </a>
              </section>
            )}

            {category.appDemo && (
              <section className="mb-5">
                <h3 className="font-semibold text-indigo-600 mb-1">App Demo:</h3>
                <a
                  href={category.appDemo}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-700 hover:underline break-words"
                  title={category.appDemo}
                >
                  {category.appDemo}
                </a>
              </section>
            )}

            {category.appDemos && category.appDemos.length > 0 && (
              <section className="mb-5">
                <h3 className="font-semibold text-indigo-600 mb-2">App Demo Links:</h3>
                <div className="max-h-24 overflow-y-auto pr-2 space-y-1">
                  {category.appDemos.map((link, i) => (
                    <a
                      key={i}
                      href={link}
                      target="_blank"
                      rel="noreferrer"
                      className="block text-blue-700 hover:underline break-words truncate"
                      title={link}
                    >
                      {link}
                    </a>
                  ))}
                </div>
              </section>
            )}

            {category.loginLink && (
              <section className="mb-5">
                <h3 className="font-semibold text-indigo-600 mb-1">Login Link:</h3>
                <a
                  href={category.loginLink}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-700 hover:underline break-words"
                  title={category.loginLink}
                >
                  {category.loginLink}
                </a>
              </section>
            )}

            {category.adminLogin && (
              <section className="mb-5">
                <h3 className="font-semibold text-indigo-600 mb-1">Admin Login Link:</h3>
                <a
                  href={category.adminLogin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-700 hover:underline break-words"
                  title={category.adminLogin}
                >
                  {category.adminLogin}
                </a>
              </section>
            )}

            {category.extraLinks && (
              <section className="mb-5">
                <h3 className="font-semibold text-indigo-600 mb-2">Additional Links:</h3>
                <div className="space-y-2 text-gray-700 text-sm">
                  {category.extraLinks.map((link, i) => (
                    <p key={i}>
                      <strong>{link.label}:</strong>{" "}
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-700 hover:underline break-words"
                        title={link.url}
                      >
                        {link.url}
                      </a>
                      {link.admissionId && (
                        <span className="ml-2 inline-block bg-indigo-100 text-indigo-800 rounded px-2 py-0.5 font-mono text-xs">
                          Admission ID: {link.admissionId}
                        </span>
                      )}
                    </p>
                  ))}
                </div>
              </section>
            )}

            {category.credentials && (
              <section className="mt-auto pt-4 border-t border-indigo-300">
                <h3 className="font-semibold text-indigo-600 mb-3">Credentials</h3>
                <ul className="space-y-3">
                  {category.credentials.map(({ user, pass, role }, i) => (
                    <li
                      key={i}
                      className="flex justify-between items-center bg-indigo-50 border border-indigo-200 rounded-md p-3 font-mono text-sm"
                      title={`${role || "User"} credentials`}
                    >
                      <span className="text-indigo-900 font-semibold">
                        {role ? `${role} User:` : "User:"}{" "}
                        <span className="text-indigo-700 break-all">{user}</span>
                      </span>
                      <span className="bg-indigo-200 text-indigo-900 rounded px-2 py-0.5 font-semibold select-all">
                        {pass}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReadyProducts;
