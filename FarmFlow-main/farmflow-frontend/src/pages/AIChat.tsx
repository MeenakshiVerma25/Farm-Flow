import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Mic, Camera, FileText } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: 'Hello! I\'m your AI agricultural assistant. I can help you with  market price preddiction, and farming best practices. How can I assist you today?',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const simulateAIResponse = async (userMessage: string): Promise<string> => {
  await new Promise(resolve => setTimeout(resolve, 1000)); // simulate typing delay

  const responses = {
    overview: `Welcome to Digital Agriculture Marketplace! Our platform connects farmers and buyers directly. Farmers can list their products, and Buyers can browse and purchase crops. Payments are secure and online. Role-based access ensures that each user sees features relevant to them.`,

    registration: `To register, click 'Sign Up' and choose your role: Farmer or Buyer. Fill in your details like name, email, and password. After registering, you'll receive a confirmation email to activate your account.`,

    login: `If you already have an account, click 'Login', enter your registered email and password, and access your dashboard. You can reset your password if needed.`,

    farmer_features: `As a Farmer, you can: 
1) List your products with details like crop type, quantity, and price. 
2) Track your inventory and orders. 
3) Receive notifications for new orders and buyer messages. 
4) Update product availability.`,

    buyer_features: `As a Buyer, you can: 
1) Browse products listed by verified farmers. 
2) View product details, prices, and quantity. 
3) Place orders securely. 
4) Make online payments and track delivery status.`,

    payment: `Our platform supports secure online payments. Buyers can pay directly while placing orders, and Farmers receive payment once the order is confirmed. All transactions are tracked for transparency.`,

    roles: `Role-based access ensures that Farmers and Buyers see only the features relevant to them. Farmers manage listings, Buyers can purchase products, and admin verification keeps the platform safe and secure.`,

    product_listing: `Farmers can add products by entering the crop name, quantity, price, and other details. Once listed, Buyers can view and purchase them. You can edit or remove listings anytime from your dashboard.`,

    order_tracking: `Buyers can track their orders from the 'My Orders' section. Notifications will keep you updated on order status, shipment, and delivery.`,

    account_management: `Users can manage their account details, change passwords, and update contact information from the profile section. Farmers can manage listings, and Buyers can view purchase history.`,

    support: `If you face any issues, you can contact our support team via the 'Help' section. They are available for assistance with registration, orders, payments, or technical problems.`,

    default: `I can help you understand the Digital Agriculture Marketplace. Ask me about registration, login, Farmer or Buyer features, listing products, placing orders, payments, or account management.`
  };

  const lowerMessage = userMessage.toLowerCase();

  if (lowerMessage.includes('project') || lowerMessage.includes('overview') || lowerMessage.includes('marketplace')) return responses.overview;
  if (lowerMessage.includes('register') || lowerMessage.includes('signup') || lowerMessage.includes('account creation')) return responses.registration;
  if (lowerMessage.includes('login') || lowerMessage.includes('sign in')) return responses.login;
  if (lowerMessage.includes('farmer')) return responses.farmer_features;
  if (lowerMessage.includes('buyer')) return responses.buyer_features;
  if (lowerMessage.includes('payment') || lowerMessage.includes('pay')) return responses.payment;
  if (lowerMessage.includes('role') || lowerMessage.includes('access')) return responses.roles;
  if (lowerMessage.includes('list') || lowerMessage.includes('add product') || lowerMessage.includes('sell')) return responses.product_listing;
  if (lowerMessage.includes('track') || lowerMessage.includes('order status')) return responses.order_tracking;
  if (lowerMessage.includes('profile') || lowerMessage.includes('account')) return responses.account_management;
  if (lowerMessage.includes('help') || lowerMessage.includes('support')) return responses.support;

  return responses.default;
};
  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    const aiResponse = await simulateAIResponse(inputMessage);
    
    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: 'ai',
      content: aiResponse,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, aiMessage]);
    setIsTyping(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };
const quickPrompts = [
  'Project Overview',
  'How to Register',
  'How to Login',
  'Farmer Features',
  'Buyer Features',
  'How to List a Product',
  'How to Buy a Product',
  'Payment Information',
  'Role-based Access',
  'Order Tracking',
  'Account Management',
  'Support & Help'
];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6 text-white">
            <div className="flex items-center space-x-3">
              <div className="bg-white/20 p-3 rounded-xl">
                <Bot className="h-8 w-8" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">AI Agricultural Assistant</h1>
                <p className="text-green-100">Your  farming companion</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="h-96 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                  message.type === 'user'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}>
                  <div className="flex items-start space-x-2">
                    {message.type === 'ai' && (
                      <Bot className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    )}
                    {message.type === 'user' && (
                      <User className="h-5 w-5 text-white mt-0.5 flex-shrink-0" />
                    )}
                    <div>
                      <p className="text-sm leading-relaxed">{message.content}</p>
                      <p className={`text-xs mt-1 ${
                        message.type === 'user' ? 'text-green-100' : 'text-gray-500'
                      }`}>
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="max-w-xs lg:max-w-md px-4 py-3 rounded-2xl bg-gray-100 text-gray-900">
                  <div className="flex items-center space-x-2">
                    <Bot className="h-5 w-5 text-green-600" />
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="px-6 py-4 border-t border-gray-200">
            <p className="text-sm text-gray-600 mb-3">Quick prompts:</p>
            <div className="flex flex-wrap gap-2">
              {quickPrompts.map((prompt, index) => (
                <button
                  key={index}
                  onClick={() => setInputMessage(prompt)}
                  className="text-sm bg-green-50 text-green-700 px-3 py-2 rounded-lg hover:bg-green-100 transition-colors duration-200"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-6 border-t border-gray-200 bg-gray-50">
            <div className="flex items-end space-x-3">
              <div className="flex-1">
                <textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything about farming..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none resize-none"
                  rows={2}
                />
              </div>
              <div className="flex space-x-2">
                <button className="p-3 bg-gray-200 rounded-xl hover:bg-gray-300 transition-colors duration-200">
                  <Mic className="h-5 w-5 text-gray-600" />
                </button>
                <button className="p-3 bg-gray-200 rounded-xl hover:bg-gray-300 transition-colors duration-200">
                  <Camera className="h-5 w-5 text-gray-600" />
                </button>
                <button className="p-3 bg-gray-200 rounded-xl hover:bg-gray-300 transition-colors duration-200">
                  <FileText className="h-5 w-5 text-gray-600" />
                </button>
                <button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isTyping}
                  className="p-3 bg-green-600 rounded-xl hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  <Send className="h-5 w-5 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIChat;