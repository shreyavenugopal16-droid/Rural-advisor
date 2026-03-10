import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";

interface Message {
  role: "user" | "mentor";
  text: string;
}

const INITIAL_MESSAGES: Message[] = [
  {
    role: "mentor",
    text: "Namaste! 🙏 I'm your Career Guide. Ask me anything about careers, skills, or learning paths. For example:\n\n• \"What career fits me?\"\n• \"How do I become an engineer?\"\n• \"What skills should I learn?\"",
  },
];

const RESPONSES: Record<string, string> = {
  engineer:
    "Great choice! 🛠️ To become an engineer:\n\n1. Complete 12th with Science (PCM)\n2. Pass entrance exams like JEE\n3. Get B.Tech degree (4 years)\n4. Do internships\n5. Start your career!\n\nYou can also explore ITI for diploma engineering. Visit the Technology Village to learn more!",
  career:
    "Let me help you find the right career! Think about:\n\n🌱 What do you enjoy doing?\n📚 What subjects interest you?\n💪 What are you good at?\n\nExplore our 5 villages — Technology, Healthcare, Agriculture, Skilled Trades, and Business — to discover options that match your interests!",
  skill:
    "Skills are your superpower! 💪 Here are popular skills to learn:\n\n💻 **Tech**: Programming, Data Analysis\n🏥 **Health**: Patient Care, Lab Testing\n🌾 **Agriculture**: Smart Farming, Drone Operation\n🔧 **Trades**: Electrical, Solar Installation\n📱 **Business**: Digital Marketing, Accounting\n\nClick on any career village to see detailed skill paths!",
  salary:
    "Salaries vary by field and experience:\n\n💻 Tech: ₹3-15 LPA\n🏥 Healthcare: ₹2.5-8 LPA\n🔧 Trades: ₹2-7 LPA\n🌾 Agriculture: ₹2-10 LPA\n📱 Business: ₹2-20+ LPA\n\nRemember — skills and experience matter more than the starting salary!",
  default:
    "That's a great question! 🌟 I'd suggest exploring the career villages in our 3D world. Click on any building to discover careers, skills needed, learning paths, and resources. Is there a specific area you're interested in?",
};

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("engineer") || lower.includes("tech") || lower.includes("coding") || lower.includes("programming"))
    return RESPONSES.engineer;
  if (lower.includes("career") || lower.includes("fit") || lower.includes("what should"))
    return RESPONSES.career;
  if (lower.includes("skill") || lower.includes("learn"))
    return RESPONSES.skill;
  if (lower.includes("salary") || lower.includes("money") || lower.includes("earn") || lower.includes("pay"))
    return RESPONSES.salary;
  return RESPONSES.default;
}

const MentorChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: Message = { role: "user", text: input };
    const response: Message = { role: "mentor", text: getResponse(input) };
    setMessages((prev) => [...prev, userMsg, response]);
    setInput("");
  };

  return (
    <>
      {/* Floating button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-accent flex items-center justify-center shadow-lg hover:scale-110 transition-transform animate-float"
          style={{
            boxShadow: "0 0 20px hsl(var(--sunrise-orange) / 0.4), 0 4px 15px hsl(var(--earth-dark) / 0.2)",
          }}
        >
          <span className="text-2xl">🦉</span>
        </button>
      )}

      {/* Chat panel */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[350px] max-w-[calc(100vw-3rem)] h-[500px] max-h-[calc(100vh-6rem)] flex flex-col bg-card rounded-2xl panel-glow overflow-hidden animate-scale-in">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border bg-accent/10">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🦉</span>
              <div>
                <h3 className="font-display text-base font-bold text-foreground">Career Guide</h3>
                <p className="text-xs text-muted-foreground font-body">Ask me anything!</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full bg-secondary hover:bg-muted transition-colors"
            >
              <X className="w-4 h-4 text-foreground" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] px-4 py-2.5 rounded-2xl font-body text-sm whitespace-pre-line ${
                    msg.role === "user"
                      ? "bg-accent text-accent-foreground rounded-br-md"
                      : "bg-background text-foreground rounded-bl-md border border-border"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-border">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask about careers..."
                className="flex-1 px-4 py-2.5 bg-background border border-border rounded-xl text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button
                onClick={handleSend}
                className="p-2.5 bg-accent rounded-xl hover:opacity-90 transition-opacity"
              >
                <Send className="w-4 h-4 text-accent-foreground" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MentorChatbot;
