import chatbotImage from './Images/1.png'; // Replace with actual path

const AIChatbot = () => {
  return (
    <div className="bg-white py-10 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
      <div className="md:hidden space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            AI Chatbots & Intelligent Virtual Assistants
          </h2>
          <p className="text-gray-700 text-lg">
            We build smart chatbots and virtual agents that handle customer queries, automate workflows, and improve user engagement—trained on your data and use cases.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Dialogflow, Rasa, and GPT integration</li>
            <li>Natural language understanding (NLU)</li>
            <li>Multi-platform (Web, Messenger, WhatsApp)</li>
            <li>Context-aware, dynamic conversations</li>
            <li>24/7 support automation</li>
          </ul>
          <p className="text-gray-700">
            Offer instant, intelligent assistance to your users—without human intervention.
          </p>
        </div>
        
        <div className="w-full">
          <img
            src={chatbotImage}
            alt="AI Chatbot"
            className="w-full h-auto rounded-xl shadow-md"
          />
        </div>
        <div className="hidden md:block space-y-5">
          <h2 className="text-3xl font-bold text-[#0D47A1]">
            AI Chatbots & Intelligent Virtual Assistants
          </h2>
          <p className="text-gray-700 text-lg">
            We build smart chatbots and virtual agents that handle customer queries, automate workflows, and improve user engagement—trained on your data and use cases.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Dialogflow, Rasa, and GPT integration</li>
            <li>Natural language understanding (NLU)</li>
            <li>Multi-platform (Web, Messenger, WhatsApp)</li>
            <li>Context-aware, dynamic conversations</li>
            <li>24/7 support automation</li>
          </ul>
          <p className="text-gray-700">
            Offer instant, intelligent assistance to your users—without human intervention.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIChatbot;
