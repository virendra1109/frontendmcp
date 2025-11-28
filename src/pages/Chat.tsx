
// import { useState, useEffect, useRef } from "react";
// import { Sparkles, Send, Loader2, RefreshCw } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";
// import { Badge } from "@/components/ui/badge";
// import { toast } from "sonner";
// import { ChatMessage } from "@/components/ChatMessage";
// import { QueryResultCard } from "@/components/QueryResultCard";

// // Approach Card Component
// const ApproachCard = ({ name, description, icon, isSelected, onClick }) => (
//   <div
//     className={`p-6 cursor-pointer transition-all hover:shadow-lg rounded-xl border-2 ${
//       isSelected ? "border-primary bg-primary/5" : "border-border bg-card"
//     }`}
//     onClick={onClick}
//   >
//     <div className="text-3xl mb-3">{icon}</div>
//     <h3 className="text-lg font-semibold mb-2">{name}</h3>
//     <p className="text-sm text-muted-foreground">{description}</p>
//   </div>
// );

// const exampleQueries = [
//   {
//     id: "1",
//     text: "Post a hello message in the general channel",
//     icon: "💬",
//   },
//   {
//     id: "2",
//     text: "Fetch all HubSpot deals over $10,000",
//     icon: "💰",
//   },
//   {
//     id: "3",
//     text: "List all available Slack channels",
//     icon: "📋",
//   },
//   {
//     id: "4",
//     text: "Get contacts from HubSpot and notify in Slack",
//     icon: "🔔",
//   },
// ];

// const loadingSteps = [
//   "🤖 Analyzing your query...",
//   "🔍 Selecting relevant servers...",
//   "🛠️ Searching for tools...",
//   "⚡ Executing your request...",
// ];

// const API_BASE_URL = 'http://localhost:8000';

// export default function Chat() {
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [sessionId, setSessionId] = useState("");
//   const [loadingStep, setLoadingStep] = useState(0);
//   const [selectedApproach, setSelectedApproach] = useState('approach1');
//   const messagesEndRef = useRef(null);

//   const approachNames = {
//     approach1: "Orchestration with Multiple MCP",
//     approach2: "Orchestration with Multiple Agents"
//   };

//   // Load saved messages, session, and approach on mount
//   useEffect(() => {
//     const saved = localStorage.getItem("chat_messages");
//     const savedSession = localStorage.getItem("session_id");
//     const savedApproach = localStorage.getItem("selected_approach");
//     if (saved) {
//       try {
//         setMessages(JSON.parse(saved));
//       } catch (e) {
//         console.error("Failed to parse saved messages", e);
//       }
//     }
//     if (savedSession) {
//       setSessionId(savedSession);
//     }
//     if (savedApproach) {
//       setSelectedApproach(savedApproach);
//     }
//   }, []);

//   // Save messages to localStorage whenever they change
//   useEffect(() => {
//     if (messages.length > 0) {
//       localStorage.setItem("chat_messages", JSON.stringify(messages));
//     }
//   }, [messages]);

//   // Save session ID to localStorage whenever it changes
//   useEffect(() => {
//     if (sessionId) {
//       localStorage.setItem("session_id", sessionId);
//     }
//   }, [sessionId]);

//   // Save selected approach to localStorage whenever it changes
//   useEffect(() => {
//     localStorage.setItem("selected_approach", selectedApproach);
//   }, [selectedApproach]);

//   // Auto-scroll to bottom when messages change
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   // Loading step animation
//   useEffect(() => {
//     if (loading) {
//       const interval = setInterval(() => {
//         setLoadingStep((prev) => (prev + 1) % loadingSteps.length);
//       }, 1500);
//       return () => clearInterval(interval);
//     }
//   }, [loading]);

//   const handleNewConversation = async () => {
//     try {
//       // Clear session from backend if exists
//       if (sessionId) {
//         try {
//           await fetch(`${API_BASE_URL}/clear-session`, {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ session_id: sessionId, approach: selectedApproach }),
//           });
//         } catch (error) {
//           console.log("Session already cleared or doesn't exist");
//         }
//       }
      
//       // Create new session
//       const response = await fetch(`${API_BASE_URL}/sessions?approach=${selectedApproach}`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//       });
      
//       if (response.ok) {
//         const data = await response.json();
//         setSessionId(data.session_id);
//         localStorage.setItem("session_id", data.session_id);
//       }
      
//       // Clear messages and local storage
//       setMessages([]);
//       localStorage.removeItem("chat_messages");
      
//       toast.success("Started new conversation", {
//         description: "Previous context cleared successfully",
//       });
//     } catch (error) {
//       console.error("Error starting new conversation:", error);
      
//       // Even if there's an error, clear the local state
//       setMessages([]);
//       setSessionId("");
//       localStorage.removeItem("chat_messages");
//       localStorage.removeItem("session_id");
      
//       toast.info("Conversation cleared", {
//         description: "Starting fresh conversation",
//       });
//     }
//   };

//   const formatResponseContent = (content) => {
//     if (typeof content === 'string') {
//       return content;
//     }
    
//     if (typeof content === 'object') {
//       try {
//         if (content.deals && Array.isArray(content.deals)) {
//           return content.deals.map((deal) => 
//             `Deal: ${deal.dealname}\n` +
//             `Amount: $${Number(deal.amount).toLocaleString()}\n` +
//             `Stage: ${deal.dealstage || 'Not set'}\n` +
//             `Close Date: ${deal.closedate ? new Date(deal.closedate).toLocaleDateString() : 'Not set'}\n` +
//             `Owner: ${deal.owner || 'Not assigned'}\n`
//           ).join('\n---\n');
//         }
        
//         if (content.channels && Array.isArray(content.channels)) {
//           return 'Available Slack Channels:\n\n' + 
//             content.channels.map((channel) => 
//               `#${channel.name} - ${channel.purpose?.value || 'No purpose set'}`
//             ).join('\n');
//         }
        
//         const formatted = Object.entries(content).map(([key, value]) => {
//           if (Array.isArray(value)) {
//             return `${key}:\n${value.map(item => `  - ${JSON.stringify(item)}`).join('\n')}`;
//           }
//           return `${key}: ${JSON.stringify(value)}`;
//         }).join('\n');
        
//         return formatted || JSON.stringify(content, null, 2);
//       } catch (e) {
//         return String(content);
//       }
//     }
    
//     return String(content);
//   };

//   const handleSubmit = async (queryText) => {
//     const query = queryText || input.trim();
//     if (!query) return;

//     const userMessage = {
//       id: Date.now().toString(),
//       role: "user",
//       content: query,
//       timestamp: Date.now(),
//     };

//     setMessages((prev) => [...prev, userMessage]);
//     setInput("");
//     setLoading(true);
//     setLoadingStep(0);

//     const startTime = Date.now();

//     try {
//       const response = await fetch(`${API_BASE_URL}/query`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ 
//           query, 
//           session_id: sessionId || undefined, 
//           approach: selectedApproach 
//         }),
//       });

//       if (!response.ok) {
//         const error = await response.json().catch(() => ({ detail: 'Failed to process query' }));
//         throw new Error(error.detail || 'Failed to process query');
//       }

//       const data = await response.json();
//       const processingTime = (Date.now() - startTime) / 1000;

//       if (!sessionId && data.session_id) {
//         setSessionId(data.session_id);
//       }

//       const formattedResult = formatResponseContent(data.result);

//       const assistantMessage = {
//         id: (Date.now() + 1).toString(),
//         role: "assistant",
//         content: formattedResult,
//         timestamp: Date.now(),
//         queryResult: data,
//         processingTime,
//       };

//       setMessages((prev) => [...prev, assistantMessage]);
//       toast.success("Query executed successfully!", {
//         description: `Completed in ${processingTime.toFixed(2)}s`,
//       });
//     } catch (error) {
//       console.error("Query processing error:", error);
//       toast.error("Failed to process query", {
//         description: error.message,
//       });
//       const errorMessage = {
//         id: (Date.now() + 1).toString(),
//         role: "assistant",
//         content: `Error: ${error.message}`,
//         timestamp: Date.now(),
//       };
//       setMessages((prev) => [...prev, errorMessage]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleKeyDown = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       handleSubmit();
//     }
//   };

//   return (
//     <div className="flex flex-col h-screen">
//       {/* Header */}
//       <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
//         <div className="container max-w-5xl mx-auto px-4 py-6">
//           <div className="flex items-start justify-between">
//             <div>
//               <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2 mb-2">
//                 <Sparkles className="h-7 w-7 text-primary animate-pulse" />
//                 Multi-Agent MCP Orchestrator
//               </h1>
//               {messages.length > 0 && (
//                 <Badge variant="secondary" className="text-xs">
//                   Using: {approachNames[selectedApproach]}
//                 </Badge>
//               )}
//             </div>
//             {messages.length > 0 && (
//               <Button
//                 onClick={handleNewConversation}
//                 variant="outline"
//                 className="gap-2"
//               >
//                 <RefreshCw className="h-4 w-4" />
//                 New Conversation
//               </Button>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Messages Area */}
//       <div className="flex-1 overflow-y-auto">
//         <div className="container max-w-5xl mx-auto px-4 py-6">
//           {messages.length === 0 ? (
//             <div className="text-center py-12 space-y-8">
//               <div className="inline-block">
//                 <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center animate-pulse">
//                   <Sparkles className="h-10 w-10 text-white" />
//                 </div>
//               </div>
//               <div>
//                 <h2 className="text-xl font-semibold mb-2">Welcome to Multi-Agent MCP Orchestrator</h2>
//                 <p className="text-muted-foreground mb-4">
//                   Select an approach and try out some example queries
//                 </p>
//               </div>
              
//               {/* Approach Selection */}
//               <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto mb-8">
//                 <ApproachCard
//                   name="Orchestration with Multiple MCP"
//                   description="Direct orchestration using multiple Model Context Protocol servers"
//                   icon="🎯"
//                   isSelected={selectedApproach === 'approach1'}
//                   onClick={() => setSelectedApproach('approach1')}
//                 />
//                 <ApproachCard
//                   name="Orchestration with Multiple Agents"
//                   description="Advanced multi-agent orchestration with intelligent routing"
//                   icon="⚡"
//                   isSelected={selectedApproach === 'approach2'}
//                   onClick={() => setSelectedApproach('approach2')}
//                 />
//               </div>

//               <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
//                 {exampleQueries.map((example) => (
//                   <button
//                     key={example.id}
//                     onClick={() => handleSubmit(example.text)}
//                     className="p-4 rounded-lg border border-border bg-card hover:bg-accent transition-all text-left hover-glow"
//                   >
//                     <div className="text-2xl mb-2">{example.icon}</div>
//                     <p className="text-sm">{example.text}</p>
//                   </button>
//                 ))}
//               </div>
//             </div>
//           ) : (
//             <div className="space-y-4">
//               {messages.map((message) => (
//                 <div key={message.id}>
//                   <ChatMessage message={message} />
//                   {message.queryResult && (
//                     <QueryResultCard
//                       result={message.queryResult}
//                       processingTime={message.processingTime}
//                     />
//                   )}
//                 </div>
//               ))}
//               {loading && (
//                 <div className="flex gap-3 mb-6 animate-fade-in">
//                   <div className="w-8 h-8 rounded-full bg-card flex items-center justify-center">
//                     <Loader2 className="h-5 w-5 text-primary animate-spin" />
//                   </div>
//                   <div className="flex flex-col gap-1">
//                     <div className="px-4 py-3 rounded-lg bg-card border border-border">
//                       <p className="text-sm text-muted-foreground animate-pulse">
//                         {loadingSteps[loadingStep]}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               )}
//               <div ref={messagesEndRef} />
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Input Area */}
//       <div className="border-t border-border bg-card/50 backdrop-blur-sm sticky bottom-0">
//         <div className="container max-w-5xl mx-auto px-4 py-4">
//           <div className="relative">
//             <Textarea
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               onKeyDown={handleKeyDown}
//               placeholder="Type your message... (Enter to send, Shift+Enter for new line)"
//               className="min-h-[80px] pr-14 resize-none"
//               disabled={loading}
//             />
//             <Button
//               onClick={() => handleSubmit()}
//               disabled={loading || !input.trim()}
//               size="icon"
//               className="absolute bottom-2 right-2 bg-primary hover:bg-primary/90"
//             >
//               <Send className="h-5 w-5" />
//             </Button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState, useEffect, useRef } from "react";
import { Sparkles, Send, Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { ChatMessage } from "@/components/ChatMessage";
import { QueryResultCard } from "@/components/QueryResultCard";

const ApproachCard = ({ name, description, icon, isSelected, onClick }) => (
  <div
    className={`p-6 cursor-pointer transition-all hover:shadow-lg rounded-xl border-2 ${
      isSelected ? "border-primary bg-primary/5" : "border-border bg-card"
    }`}
    onClick={onClick}
  >
    <div className="text-3xl mb-3">{icon}</div>
    <h3 className="text-lg font-semibold mb-2">{name}</h3>
    <p className="text-sm text-muted-foreground">{description}</p>
  </div>
);

const exampleQueries = [
  {
    id: "1",
    text: "Post a hello message in the general channel",
    icon: "💬",
  },
  {
    id: "2",
    text: "Fetch all HubSpot deals over $10,000",
    icon: "💰",
  },
  {
    id: "3",
    text: "List all available Slack channels",
    icon: "📋",
  },
  {
    id: "4",
    text: "Get contacts from HubSpot and notify in Slack",
    icon: "🔔",
  },
];

const loadingSteps = [
  "🤖 Analyzing your query...",
  "🔍 Selecting relevant servers...",
  "🛠️ Searching for tools...",
  "⚡ Executing your request...",
];

const API_BASE_URL = 'http://localhost:8000';

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState("");
  const [loadingStep, setLoadingStep] = useState(0);
  const [selectedApproach, setSelectedApproach] = useState('approach1'); // Changed default to approach1
  const messagesEndRef = useRef(null);

  const approachNames = {
    approach1: "Orchestration with Multiple MCP",
    approach2: "Orchestration with Multiple Agents"
  };

  useEffect(() => {
    const saved = localStorage.getItem("chat_messages");
    const savedSession = localStorage.getItem("session_id");
    const savedApproach = localStorage.getItem("selected_approach");
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved messages", e);
      }
    }
    if (savedSession) {
      setSessionId(savedSession);
    }
    if (savedApproach) {
      setSelectedApproach(savedApproach);
    }
  }, []);

  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem("chat_messages", JSON.stringify(messages));
    }
  }, [messages]);

  useEffect(() => {
    if (sessionId) {
      localStorage.setItem("session_id", sessionId);
    }
  }, [sessionId]);

  useEffect(() => {
    localStorage.setItem("selected_approach", selectedApproach);
  }, [selectedApproach]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (loading) {
      const interval = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % loadingSteps.length);
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [loading]);

  const handleNewConversation = async () => {
    try {
      if (sessionId) {
        try {
          await fetch(`${API_BASE_URL}/sessions/clear`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ session_id: sessionId, approach: selectedApproach }),
          });
        } catch (error) {
          console.log("Session already cleared or doesn't exist");
        }
      }
      
      setMessages([]);
      setSessionId("");
      localStorage.removeItem("chat_messages");
      localStorage.removeItem("session_id");
      
      toast.success("Started new conversation", {
        description: "Previous context cleared successfully",
      });
    } catch (error) {
      console.error("Error starting new conversation:", error);
      
      setMessages([]);
      setSessionId("");
      localStorage.removeItem("chat_messages");
      localStorage.removeItem("session_id");
      
      toast.info("Conversation cleared", {
        description: "Starting fresh conversation",
      });
    }
  };

  const formatResponseContent = (content) => {
    if (typeof content === 'string') {
      return content;
    }
    
    if (typeof content === 'object') {
      try {
        if (content.deals && Array.isArray(content.deals)) {
          return content.deals.map((deal) => 
            `Deal: ${deal.dealname}\n` +
            `Amount: $${Number(deal.amount).toLocaleString()}\n` +
            `Stage: ${deal.dealstage || 'Not set'}\n` +
            `Close Date: ${deal.closedate ? new Date(deal.closedate).toLocaleDateString() : 'Not set'}\n` +
            `Owner: ${deal.owner || 'Not assigned'}\n`
          ).join('\n---\n');
        }
        
        if (content.channels && Array.isArray(content.channels)) {
          return 'Available Slack Channels:\n\n' + 
            content.channels.map((channel) => 
              `#${channel.name} - ${channel.purpose?.value || 'No purpose set'}`
            ).join('\n');
        }
        
        const formatted = Object.entries(content).map(([key, value]) => {
          if (Array.isArray(value)) {
            return `${key}:\n${value.map(item => `  - ${JSON.stringify(item)}`).join('\n')}`;
          }
          return `${key}: ${JSON.stringify(value)}`;
        }).join('\n');
        
        return formatted || JSON.stringify(content, null, 2);
      } catch (e) {
        return String(content);
      }
    }
    
    return String(content);
  };

  const handleSubmit = async (queryText) => {
    const query = queryText || input.trim();
    if (!query) return;

    const userMessage = {
      id: Date.now().toString(),
      role: "user",
      content: query,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);
    setLoadingStep(0);

    const startTime = Date.now();

    try {
      const response = await fetch(`${API_BASE_URL}/query`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          query, 
          session_id: sessionId || undefined, 
          approach: selectedApproach 
        }),
      });

      if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: 'Failed to process query' }));
        throw new Error(error.detail || 'Failed to process query');
      }

      const data = await response.json();
      const processingTime = (Date.now() - startTime) / 1000;

      // Handle session_id from response
      if (!sessionId && data.session_id) {
        setSessionId(data.session_id);
      }

      const formattedResult = formatResponseContent(data.result);

      const assistantMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: formattedResult,
        timestamp: Date.now(),
        queryResult: data,
        processingTime,
      };

      setMessages((prev) => [...prev, assistantMessage]);
      toast.success("Query executed successfully!", {
        description: `Completed in ${processingTime.toFixed(2)}s`,
      });
    } catch (error) {
      console.error("Query processing error:", error);
      toast.error("Failed to process query", {
        description: error.message,
      });
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `Error: ${error.message}`,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="flex flex-col h-screen">
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container max-w-5xl mx-auto px-4 py-6">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2 mb-2">
                <Sparkles className="h-7 w-7 text-primary animate-pulse" />
                Multi-Agent MCP Orchestrator
              </h1>
              {messages.length > 0 && (
                <Badge variant="secondary" className="text-xs">
                  Using: {approachNames[selectedApproach]}
                </Badge>
              )}
            </div>
            {messages.length > 0 && (
              <Button
                onClick={handleNewConversation}
                variant="outline"
                className="gap-2"
              >
                <RefreshCw className="h-4 w-4" />
                New Conversation
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="container max-w-5xl mx-auto px-4 py-6">
          {messages.length === 0 ? (
            <div className="text-center py-12 space-y-8">
              <div className="inline-block">
                <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center animate-pulse">
                  <Sparkles className="h-10 w-10 text-white" />
                </div>
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-2">Welcome to Multi-Agent MCP Orchestrator</h2>
                <p className="text-muted-foreground mb-4">
                  Select an approach and try out some example queries
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto mb-8">
                <ApproachCard
                  name="Orchestration with Multiple MCP"
                  description="Direct orchestration using multiple Model Context Protocol servers"
                  icon="🎯"
                  isSelected={selectedApproach === 'approach1'}
                  onClick={() => setSelectedApproach('approach1')}
                />
                <ApproachCard
                  name="Orchestration with Multiple Agents"
                  description="Advanced multi-agent orchestration with intelligent routing"
                  icon="⚡"
                  isSelected={selectedApproach === 'approach2'}
                  onClick={() => setSelectedApproach('approach2')}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
                {exampleQueries.map((example) => (
                  <button
                    key={example.id}
                    onClick={() => handleSubmit(example.text)}
                    className="p-4 rounded-lg border border-border bg-card hover:bg-accent transition-all text-left hover-glow"
                  >
                    <div className="text-2xl mb-2">{example.icon}</div>
                    <p className="text-sm">{example.text}</p>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message) => (
                <div key={message.id}>
                  <ChatMessage message={message} />
                  {message.queryResult && (
                    <QueryResultCard
                      result={message.queryResult}
                      processingTime={message.processingTime}
                    />
                  )}
                </div>
              ))}
              {loading && (
                <div className="flex gap-3 mb-6 animate-fade-in">
                  <div className="w-8 h-8 rounded-full bg-card flex items-center justify-center">
                    <Loader2 className="h-5 w-5 text-primary animate-spin" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="px-4 py-3 rounded-lg bg-card border border-border">
                      <p className="text-sm text-muted-foreground animate-pulse">
                        {loadingSteps[loadingStep]}
                      </p>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-border bg-card/50 backdrop-blur-sm sticky bottom-0">
        <div className="container max-w-5xl mx-auto px-4 py-4">
          <div className="relative">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message... (Enter to send, Shift+Enter for new line)"
              className="min-h-[80px] pr-14 resize-none"
              disabled={loading}
            />
            <Button
              onClick={() => handleSubmit()}
              disabled={loading || !input.trim()}
              size="icon"
              className="absolute bottom-2 right-2 bg-primary hover:bg-primary/90"
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}