import dataScrapingImage from './Images/1.jpg'; // Replace with actual path

const DataScraping = () => {
  return (
    <div className="bg-white py-3 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        <div className="space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            Automated Web Data Scraping at Scale
          </h2>
          <p className="text-gray-700 text-lg">
            We extract structured data from websites and online directories using robust, customizable scraping bots—bypassing captchas, pagination, and anti-bot systems.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Headless scraping with Puppeteer / Playwright</li>
            <li>Anti-bot bypass (rotating proxies & headers)</li>
            <li>Scheduled jobs & alert triggers</li>
            <li>Output to CSV, JSON, or DB pipelines</li>
            <li>Compliance with site scraping policies</li>
          </ul>
          <p className="text-gray-700">
            Ideal for market research, price tracking, lead generation, or competitor analysis.
          </p>
        </div>
        <div className="w-full">
          <img
            src={dataScrapingImage}
            alt="Data Scraping"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default DataScraping;
