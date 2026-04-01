/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { MapPin, ShoppingCart, Send, Upload, Sparkles, Loader2, ArrowRight, Play, Star, ChevronRight } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import ReactMarkdown from 'react-markdown';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function App() {
  return (
    <div className="min-h-screen bg-drp-cream font-sans text-drp-carbon overflow-x-hidden selection:bg-drp-red selection:text-white">
      <Navbar />
      <main>
        <HeroSection />
        <NewstalgiaGrid />
        <DirtySodaLab />
        <SocialProof />
        <SmartFooter />
      </main>
    </div>
  );
}

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-drp-cream/90 backdrop-blur-md border-b border-drp-carbon/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="font-display font-black text-3xl tracking-tighter text-drp-red italic">
          Dr Pepper
        </div>
        <div className="hidden md:flex space-x-8 font-semibold text-sm uppercase tracking-wider">
          <a href="#flavors" className="hover:text-drp-red transition-colors">Flavors</a>
          <a href="#lab" className="hover:text-drp-red transition-colors">Dirty Soda Lab</a>
          <a href="#community" className="hover:text-drp-red transition-colors">Community</a>
        </div>
        <button className="bg-drp-red text-white px-6 py-2.5 rounded-full font-bold uppercase tracking-wide text-sm hover:bg-red-800 transition-colors shadow-lg shadow-drp-red/20">
          Buy Now
        </button>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-block bg-drp-carbon text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              The 2026 Drop
            </div>
            <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl font-black leading-[0.85] tracking-tight mb-6 uppercase">
              23 Flavors.<br />
              <span className="text-drp-red">Infinite</span><br />
              Possibilities.
            </h1>
            <p className="text-lg sm:text-xl text-drp-carbon/80 mb-10 font-medium max-w-lg leading-relaxed">
              Experience the one and only Dr Pepper. From the classic 23-flavor blend to the new Creamy Coconut drop, find your perfect match.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex items-center justify-center gap-2 bg-drp-red text-white px-8 py-4 rounded-full font-bold uppercase tracking-wide hover:bg-red-800 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-drp-red/30">
                <ShoppingCart className="w-5 h-5" />
                Buy Online
              </button>
              <button className="flex items-center justify-center gap-2 bg-white text-drp-carbon border-2 border-drp-carbon px-8 py-4 rounded-full font-bold uppercase tracking-wide hover:bg-drp-carbon hover:text-white transition-all hover:scale-105 active:scale-95">
                <MapPin className="w-5 h-5" />
                Find Near Me
              </button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="relative"
          >
            <div className="absolute inset-0 bg-drp-red/20 rounded-full blur-3xl transform scale-150"></div>
            <img 
              src="https://images.unsplash.com/photo-1622543925917-763c34d1a86e?q=80&w=2070&auto=format&fit=crop" 
              alt="Dr Pepper Can" 
              className="relative z-10 w-full max-w-md mx-auto drop-shadow-2xl rounded-3xl object-cover aspect-[3/4]"
              referrerPolicy="no-referrer"
            />
            
            {/* Floating Badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -right-4 top-10 bg-white p-4 rounded-2xl shadow-xl border border-drp-carbon/5 z-20"
            >
              <div className="font-display font-bold text-xl">Creamy Coconut</div>
              <div className="text-sm text-drp-carbon/60 font-medium">Limited Edition</div>
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -left-8 bottom-20 bg-drp-carbon text-white p-4 rounded-2xl shadow-xl z-20"
            >
              <div className="font-display font-bold text-xl text-drp-red">23</div>
              <div className="text-sm font-medium">Signature Flavors</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const FLAVORS = [
  { name: "Original", desc: "The classic 23-flavor blend.", color: "bg-[#7A1F2D]", text: "text-white" },
  { name: "Creamy Coconut", desc: "The viral 2026 drop.", color: "bg-[#E8DCC4]", text: "text-drp-carbon" },
  { name: "Strawberries & Cream", desc: "Sweet, smooth, refreshing.", color: "bg-[#FFB6C1]", text: "text-drp-carbon" },
  { name: "Cherry", desc: "A bold cherry twist.", color: "bg-[#8B0000]", text: "text-white" },
];

function NewstalgiaGrid() {
  return (
    <section id="flavors" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-6xl font-black uppercase tracking-tight mb-4">
            The Classics & The Drops
          </h2>
          <p className="text-lg text-drp-carbon/70 max-w-2xl mx-auto font-medium">
            From the timeless original to our latest viral flavor mashups. Explore the lineup.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FLAVORS.map((flavor, idx) => (
            <motion.div
              key={flavor.name}
              whileHover={{ y: -10 }}
              className={`relative overflow-hidden rounded-3xl p-8 h-80 flex flex-col justify-end cursor-pointer group ${flavor.color} ${flavor.text}`}
            >
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
              <div className="relative z-10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="font-display text-3xl font-black uppercase leading-none mb-2">{flavor.name}</h3>
                <p className="font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  {flavor.desc}
                </p>
              </div>
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-4 group-hover:translate-x-0">
                <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  image?: string;
};

function DirtySodaLab() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Welcome to the **Dirty Soda Lab**! 🧪🥤\n\nTell me what flavors you're craving, or upload a photo of ingredients you have, and I'll mix up a custom Dr Pepper Dirty Soda recipe just for you!"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() && !selectedImage) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      image: selectedImage || undefined
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setSelectedImage(null);
    setIsLoading(true);

    try {
      let responseText = "";
      
      const systemInstruction = `You are the ultimate Dr Pepper "Dirty Soda" mixologist. Your goal is to create fun, delicious, Gen-Z appealing Dirty Soda recipes using Dr Pepper as the base. 
      If the user provides an image, analyze the ingredients in the image and suggest a recipe using them with Dr Pepper.
      If they provide text, suggest a recipe based on their craving.
      Always include:
      1. A catchy name for the drink.
      2. Ingredients list (always starting with Dr Pepper).
      3. Simple instructions.
      Keep the tone fun, energetic, and slightly playful. Use emojis. Never use periods in "Dr Pepper".`;

      if (userMessage.image) {
        // Image analysis using gemini-3.1-pro-preview
        const base64Data = userMessage.image.split(',')[1];
        const mimeType = userMessage.image.match(/data:(.*?);base64/)?.[1] || 'image/jpeg';
        
        const response = await ai.models.generateContent({
          model: 'gemini-3.1-pro-preview',
          contents: {
            parts: [
              { text: input || "What kind of Dirty Soda can I make with these ingredients?" },
              { inlineData: { data: base64Data, mimeType } }
            ]
          },
          config: { systemInstruction }
        });
        responseText = response.text || "I couldn't mix that up right now.";
      } else {
        // Text only chat using gemini-3-flash-preview
        const chat = ai.chats.create({
          model: 'gemini-3-flash-preview',
          config: { systemInstruction }
        });
        
        // Feed previous history (simplified for this demo)
        const response = await chat.sendMessage({ message: input });
        responseText = response.text || "I couldn't mix that up right now.";
      }

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseText
      }]);
    } catch (error) {
      console.error("Error generating recipe:", error);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "Oops! The lab equipment malfunctioned. Try again!"
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="lab" className="py-24 bg-drp-carbon text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-drp-red/20 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center gap-3 mb-6 text-drp-red">
              <Sparkles className="w-6 h-6" />
              <span className="font-bold uppercase tracking-widest text-sm">AI Mixology</span>
            </div>
            <h2 className="font-display text-5xl md:text-7xl font-black uppercase tracking-tight mb-6 leading-none">
              The Dirty<br />Soda Lab
            </h2>
            <p className="text-xl text-white/70 mb-8 font-medium leading-relaxed">
              Upload a pic of your fridge or tell us what you're craving. Our AI mixologist will craft the ultimate custom Dr Pepper Dirty Soda recipe just for you.
            </p>
            
            <div className="hidden lg:grid grid-cols-2 gap-4">
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                <div className="text-3xl mb-4">🥥🍋</div>
                <h4 className="font-bold mb-2">Coconut Lime</h4>
                <p className="text-sm text-white/60">Dr Pepper + Coconut Cream + Fresh Lime</p>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                <div className="text-3xl mb-4">🍓🍦</div>
                <h4 className="font-bold mb-2">Strawberries & Cream</h4>
                <p className="text-sm text-white/60">Dr Pepper + Strawberry Puree + Vanilla Cream</p>
              </div>
            </div>
          </div>

          {/* Chat Interface */}
          <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col h-[600px] border-4 border-white/10">
            <div className="bg-drp-red p-6 text-white flex items-center justify-between">
              <div>
                <h3 className="font-display font-bold text-2xl uppercase">Mixologist AI</h3>
                <p className="text-white/80 text-sm font-medium">Powered by Gemini</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-drp-cream">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl p-5 ${
                    msg.role === 'user' 
                      ? 'bg-drp-carbon text-white rounded-tr-sm' 
                      : 'bg-white text-drp-carbon shadow-md border border-drp-carbon/5 rounded-tl-sm'
                  }`}>
                    {msg.image && (
                      <img src={msg.image} alt="Uploaded ingredients" className="w-full max-w-[200px] rounded-xl mb-3 object-cover" />
                    )}
                    <div className="prose prose-sm max-w-none prose-p:leading-relaxed prose-strong:text-current">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white text-drp-carbon shadow-md border border-drp-carbon/5 rounded-2xl rounded-tl-sm p-5 flex items-center gap-3">
                    <Loader2 className="w-5 h-5 animate-spin text-drp-red" />
                    <span className="font-medium text-sm">Mixing your recipe...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 bg-white border-t border-drp-carbon/10">
              {selectedImage && (
                <div className="mb-3 relative inline-block">
                  <img src={selectedImage} alt="Preview" className="h-16 w-16 object-cover rounded-lg border border-drp-carbon/20" />
                  <button 
                    onClick={() => setSelectedImage(null)}
                    className="absolute -top-2 -right-2 bg-drp-red text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold"
                  >
                    ×
                  </button>
                </div>
              )}
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-4 text-drp-carbon/60 hover:text-drp-red hover:bg-drp-red/5 rounded-xl transition-colors"
                  title="Upload ingredients photo"
                >
                  <Upload className="w-6 h-6" />
                </button>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="e.g., I have vanilla syrup and heavy cream..."
                  className="flex-1 bg-drp-cream border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-drp-red text-drp-carbon placeholder:text-drp-carbon/40 font-medium"
                />
                <button
                  type="submit"
                  disabled={isLoading || (!input.trim() && !selectedImage)}
                  className="bg-drp-red text-white p-4 rounded-xl hover:bg-red-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-6 h-6" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const UGC_POSTS = [
  { id: 1, handle: "@sodamixology", likes: "124K", img: "https://images.unsplash.com/photo-1556881286-fc6915169721?q=80&w=1000&auto=format&fit=crop" },
  { id: 2, handle: "@drpfanatic", likes: "89K", img: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?q=80&w=1000&auto=format&fit=crop" },
  { id: 3, handle: "@gamedaydrinks", likes: "210K", img: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?q=80&w=1000&auto=format&fit=crop" },
  { id: 4, handle: "@sweettooth", likes: "45K", img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1000&auto=format&fit=crop" },
];

function SocialProof() {
  return (
    <section id="community" className="py-24 bg-drp-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="font-display text-4xl md:text-6xl font-black uppercase tracking-tight mb-4">
              Dr Pepper Nation
            </h2>
            <p className="text-lg text-drp-carbon/70 font-medium max-w-xl">
              See how the community is mixing it up. Tag #DrPepperDirtySoda to be featured.
            </p>
          </div>
          <button className="flex items-center gap-2 font-bold uppercase tracking-wide hover:text-drp-red transition-colors">
            View All <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {UGC_POSTS.map((post) => (
            <div key={post.id} className="relative group rounded-2xl overflow-hidden aspect-[4/5] cursor-pointer">
              <img src={post.img} alt="UGC" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80"></div>
              
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                  <Play className="w-5 h-5 text-white fill-white" />
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <div className="font-bold text-sm mb-1">{post.handle}</div>
                <div className="flex items-center gap-1 text-xs font-medium text-white/80">
                  <Star className="w-3 h-3 fill-white" /> {post.likes}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SmartFooter() {
  return (
    <footer className="bg-drp-carbon text-white pt-20 pb-10 border-t-8 border-drp-red">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 mb-16">
          <div>
            <h2 className="font-display text-5xl font-black uppercase tracking-tight mb-6">
              Find Your Flavor
            </h2>
            <p className="text-white/70 mb-8 font-medium max-w-md">
              Enter your zip code to find Dr Pepper at a retailer near you, or order directly via Amazon or Walmart.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="text" 
                placeholder="Enter Zip Code" 
                className="bg-white/10 border border-white/20 rounded-full px-6 py-4 focus:outline-none focus:border-drp-red text-white placeholder:text-white/40 font-medium flex-1"
              />
              <button className="bg-drp-red text-white px-8 py-4 rounded-full font-bold uppercase tracking-wide hover:bg-red-800 transition-colors">
                Search
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-white/50">Shop</h4>
              <ul className="space-y-4 font-medium">
                <li><a href="#" className="hover:text-drp-red transition-colors">Amazon</a></li>
                <li><a href="#" className="hover:text-drp-red transition-colors">Walmart</a></li>
                <li><a href="#" className="hover:text-drp-red transition-colors">Target</a></li>
                <li><a href="#" className="hover:text-drp-red transition-colors">Kroger</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-white/50">Connect</h4>
              <ul className="space-y-4 font-medium">
                <li><a href="#" className="hover:text-drp-red transition-colors">TikTok</a></li>
                <li><a href="#" className="hover:text-drp-red transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-drp-red transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-drp-red transition-colors">YouTube</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/40 font-medium">
          <div>© 2026 Dr Pepper/Seven Up, Inc.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

