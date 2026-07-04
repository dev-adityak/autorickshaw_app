import { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { MessageSquare, Phone, Mail, Send, User, ShieldAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

interface ChatMessage {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
}

export function SupportPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm_init',
      text: 'Hello! Welcome to AutoRickshaw Support. How can we help you today?',
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [inputText, setInputText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  // Scroll to bottom on new message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputText.trim()) return

    const userMsg: ChatMessage = {
      id: 'u_' + Math.random().toString(36).substr(2, 9),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages((prev) => [...prev, userMsg])
    setInputText('')
    setIsTyping(true)

    // Simulate bot response after 1.5s
    setTimeout(() => {
      let replyText = "I've logged your request. One of our support executives will reach out to you shortly."
      
      const query = userMsg.text.toLowerCase()
      if (query.includes('refund') || query.includes('money') || query.includes('charge')) {
        replyText = "For billing discrepancies, refunds are processed back to the original source in 5-7 business days. Please provide your booking ID for me to verify."
      } else if (query.includes('cancel') || query.includes('fee')) {
        replyText = "If you cancel after 2 minutes of driver confirmation, a minor fee of ₹20 may apply to compensate the driver for their fuel/time."
      } else if (query.includes('driver') || query.includes('rude') || query.includes('behavior')) {
        replyText = "We take safety and behavior seriously. Please share the driver details or booking ID, and we will blacklist the driver from your account and audit their license."
      } else if (query.includes('promo') || query.includes('coupon')) {
        replyText = "You can view available promotions in the Coupons section. Enter code AUTO50 at booking for a discount!"
      }

      const botMsg: ChatMessage = {
        id: 'b_' + Math.random().toString(36).substr(2, 9),
        text: replyText,
        sender: 'bot',
        timestamp: new Date()
      }

      setMessages((prev) => [...prev, botMsg])
      setIsTyping(false)
    }, 1500)
  }

  const handleCall = () => {
    toast.success('Initiating VOIP support call...')
  }

  const handleEmail = () => {
    window.location.href = 'mailto:support@autorickshaw.com'
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
          <MessageSquare className="h-8 w-8 text-emerald-600" />
          Help & Support
        </h1>
        <p className="text-slate-500 text-sm mt-1">Need help with a trip, payment, or account issue? Chat with our support team.</p>
      </div>

      <div className="grid md:grid-cols-5 gap-6">
        
        {/* Left Side: Contact info columns (Col Span 2) */}
        <div className="md:col-span-2 space-y-4">
          <span className="text-sm font-semibold text-slate-400 uppercase tracking-widest block mb-2">Direct Contact</span>

          <Card className="rounded-[1.5rem] border-slate-200 shadow-sm bg-white overflow-hidden">
            <CardContent className="p-5 space-y-4">
              {/* Telephone */}
              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-600 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">Emergency SOS Helpline</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Available 24/7 during rides</p>
                  <button onClick={handleCall} className="text-emerald-600 text-xs font-bold mt-2 hover:underline">
                    Call +1 (800) 555-AUTO
                  </button>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4 items-start pt-4 border-t border-slate-100">
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-600 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">Email Support</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Response within 12 hours</p>
                  <button onClick={handleEmail} className="text-emerald-600 text-xs font-bold mt-2 hover:underline">
                    support@autorickshaw.com
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[1.5rem] border-amber-200 bg-amber-50/20 text-amber-900">
            <CardContent className="p-4 flex gap-3 items-start">
              <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h5 className="font-semibold text-xs text-amber-800 uppercase tracking-wider">Safety Concerns?</h5>
                <p className="text-xs text-amber-700 mt-0.5 leading-relaxed">
                  If you are in immediate danger or had an accident, press the in-app SOS button or dial 100 for police assistance.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Side: Interactive Chat widget (Col Span 3) */}
        <Card className="md:col-span-3 rounded-[1.5rem] border-slate-200 shadow-md flex flex-col h-[520px] bg-slate-50 overflow-hidden">
          <CardHeader className="bg-white border-b border-slate-100 py-4">
            <div className="flex gap-3 items-center">
              <div className="relative">
                <div className="h-10 w-10 rounded-full bg-emerald-500 flex items-center justify-center text-white text-sm font-bold shadow-sm">
                  AR
                </div>
                <div className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 border border-white" />
              </div>
              <div>
                <CardTitle className="text-sm font-bold text-slate-800">AutoRickshaw Support Bot</CardTitle>
                <CardDescription className="text-[10px] text-emerald-600 font-semibold tracking-wider uppercase">
                  Online • Typically responds instantly
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          
          {/* Chat Messages */}
          <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user'
              return (
                <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex gap-2 max-w-[80%] items-end ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`h-7 w-7 rounded-full shrink-0 flex items-center justify-center text-[10px] font-bold ${
                      isUser ? 'bg-slate-300 text-slate-700' : 'bg-emerald-500 text-white'
                    }`}>
                      {isUser ? <User className="w-3.5 h-3.5" /> : 'AR'}
                    </div>
                    <div className={`p-3 rounded-[1.25rem] text-xs leading-relaxed shadow-sm ${
                      isUser 
                        ? 'bg-emerald-600 text-white rounded-br-none' 
                        : 'bg-white text-slate-800 rounded-bl-none border border-slate-200'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                </div>
              )
            })}

            {isTyping && (
              <div className="flex justify-start">
                <div className="flex gap-2 items-end">
                  <div className="h-7 w-7 rounded-full bg-emerald-500 text-white shrink-0 flex items-center justify-center text-[10px] font-bold">
                    AR
                  </div>
                  <div className="p-3 bg-white text-slate-800 rounded-[1.25rem] rounded-bl-none border border-slate-200 flex gap-1.5 items-center shadow-sm">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </CardContent>

          {/* Form Input */}
          <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-slate-100 flex gap-2">
            <Input
              type="text"
              placeholder="Ask about refunds, cancellation fee, or safety..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 rounded-xl h-11 border-slate-200 focus:border-emerald-500 focus:ring-emerald-500 bg-slate-50 text-slate-800 text-xs"
            />
            <Button
              type="submit"
              disabled={!inputText.trim()}
              className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl h-11 w-11 p-0 shrink-0 shadow-md shadow-emerald-500/10 flex items-center justify-center transition-all"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </Card>
      </div>
    </div>
  )
}
