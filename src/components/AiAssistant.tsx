import { useState, useRef, useEffect } from 'react'
import { Button, IconButton } from './ui'
import { Icon } from './Icon'
import { cn } from '../lib/cn'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export function AiAssistant({ isOpen, onClose, context }: { isOpen: boolean; onClose: () => void; context?: string }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hi! I\'m your AI assistant. I can help you draft emails, prepare for calls, analyze opportunities, and much more. What would you like help with?',
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim()) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        'I\'d recommend focusing on the key pain points they mentioned. Would you like me to help structure those points into the email?',
        'Great idea! Let me help you craft that message. Here\'s a suggested approach: [drafted content]',
        'Based on the call notes, I suggest mentioning their Q2 budget concerns. Should I include that in the email draft?',
        'I can help you personalize this. What specific outcomes are you hoping to achieve with this follow-up?',
        'Strong positioning! Let me refine this further for maximum impact.',
      ]

      const assistantMessage: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date()
      }

      setMessages(prev => [...prev, assistantMessage])
      setIsLoading(false)
    }, 800)
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop - only covers main content, not header */}
      <div
        className="fixed inset-0 top-14 bg-black/10 z-40 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden
      />

      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-screen w-96 bg-white z-50 flex flex-col shadow-modal border-l border-ink-100">
        {/* Header */}
        <div className="border-b border-ink-100 px-5 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-brand-500 to-cyan-400 flex items-center justify-center">
              <Icon name="auto_awesome" size={18} className="text-white" />
            </div>
            <span className="font-semibold text-ink-900">AI Assistant</span>
          </div>
          <IconButton name="close" variant="ghost" onClick={onClose} />
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto bg-surface-muted px-4 py-4 space-y-4">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={cn(
                'flex gap-3',
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {msg.role === 'assistant' && (
                <div className="h-7 w-7 rounded-full bg-brand-50 flex items-center justify-center flex-shrink-0 mt-1">
                  <Icon name="auto_awesome" size={14} className="text-brand-600" />
                </div>
              )}

              <div
                className={cn(
                  'rounded-xl px-4 py-2.5 max-w-xs text-body-sm',
                  msg.role === 'assistant'
                    ? 'bg-white border border-ink-100 text-ink-900'
                    : 'bg-brand-500 text-white'
                )}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3 justify-start">
              <div className="h-7 w-7 rounded-full bg-brand-50 flex items-center justify-center flex-shrink-0">
                <Icon name="auto_awesome" size={14} className="text-brand-600" />
              </div>
              <div className="bg-white border border-ink-100 rounded-xl px-4 py-2.5 flex gap-1">
                <span className="h-2 w-2 rounded-full bg-ink-400 animate-pulse" />
                <span className="h-2 w-2 rounded-full bg-ink-400 animate-pulse animation-delay-200" />
                <span className="h-2 w-2 rounded-full bg-ink-400 animate-pulse animation-delay-400" />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="border-t border-ink-100 px-4 py-3 flex gap-2 shrink-0">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && handleSend()}
            placeholder="Ask me anything..."
            className="flex-1 h-10 rounded-full hairline bg-surface-muted px-4 text-body-sm placeholder:text-ink-400"
            disabled={isLoading}
          />
          <Button
            size="sm"
            icon="send"
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="shrink-0"
          />
        </div>
      </div>
    </>
  )
}
