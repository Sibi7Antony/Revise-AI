import React, { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Send, Plus, MessageSquare, Bot, User, FileText, ExternalLink } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  citations?: Array<{
    page: number;
    snippet: string;
  }>;
}

interface ChatThread {
  id: string;
  name: string;
  messages: Message[];
  lastUpdated: Date;
}

interface ChatInterfaceProps {
  selectedPdf: string | null;
}

export function ChatInterface({ selectedPdf }: ChatInterfaceProps) {
  const [threads, setThreads] = useState<ChatThread[]>([
    {
      id: '1',
      name: 'Motion Concepts',
      lastUpdated: new Date(),
      messages: [
        {
          id: '1',
          role: 'user',
          content: 'What is the difference between distance and displacement?',
          timestamp: new Date(Date.now() - 300000)
        },
        {
          id: '2',
          role: 'assistant',
          content: 'Great question! Distance and displacement are fundamental concepts in physics:\n\n**Distance** is the total path length traveled by an object, regardless of direction. It\'s always positive and is a scalar quantity.\n\n**Displacement** is the shortest straight-line distance between the initial and final positions, with direction specified. It\'s a vector quantity and can be positive, negative, or zero.',
          timestamp: new Date(Date.now() - 295000),
          citations: [
            { page: 34, snippet: 'Displacement is the shortest distance between initial and final positions.' },
            { page: 35, snippet: 'Distance is always positive while displacement can be positive, negative or zero.' }
          ]
        }
      ]
    }
  ]);

  const [activeThreadId, setActiveThreadId] = useState('1');
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeThread = threads.find(t => t.id === activeThreadId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeThread?.messages]);

  const createNewThread = () => {
    const newThread: ChatThread = {
      id: Date.now().toString(),
      name: 'New Chat',
      messages: [],
      lastUpdated: new Date()
    };
    setThreads(prev => [newThread, ...prev]);
    setActiveThreadId(newThread.id);
  };

  const sendMessage = async () => {
    if (!inputMessage.trim() || !activeThread) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setThreads(prev => prev.map(t => 
      t.id === activeThreadId 
        ? { ...t, messages: [...t.messages, userMessage], lastUpdated: new Date() }
        : t
    ));

    setInputMessage('');
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'I\'d be happy to help you understand this concept! Based on the PDF content, let me explain...',
        timestamp: new Date(),
        citations: [
          { page: Math.floor(Math.random() * 50) + 1, snippet: 'Relevant content from the PDF...' }
        ]
      };

      setThreads(prev => prev.map(t => 
        t.id === activeThreadId 
          ? { ...t, messages: [...t.messages, aiMessage] }
          : t
      ));
      setIsLoading(false);
    }, 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="h-full flex">
      {/* Chat Threads Sidebar */}
      <div className="w-64 border-r flex flex-col">
        <div className="p-4 border-b">
          <Button onClick={createNewThread} className="w-full gap-2">
            <Plus className="w-4 h-4" />
            New Chat
          </Button>
        </div>

        <ScrollArea className="flex-1 p-2">
          {threads.map((thread) => (
            <Card
              key={thread.id}
              className={`p-3 mb-2 cursor-pointer transition-colors ${
                activeThreadId === thread.id ? 'bg-accent' : 'hover:bg-accent/50'
              }`}
              onClick={() => setActiveThreadId(thread.id)}
            >
              <div className="flex items-start gap-2">
                <MessageSquare className="w-4 h-4 mt-1 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{thread.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {thread.messages.length} messages
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </ScrollArea>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 flex flex-col">
        {activeThread ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                <h3>{activeThread.name}</h3>
                {selectedPdf && (
                  <Badge variant="secondary" className="gap-1">
                    <FileText className="w-3 h-3" />
                    {selectedPdf}
                  </Badge>
                )}
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {activeThread.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${
                      message.role === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-[80%] ${
                        message.role === 'user' ? 'order-2' : 'order-1'
                      }`}
                    >
                      <div
                        className={`rounded-lg p-3 ${
                          message.role === 'user'
                            ? 'bg-primary text-primary-foreground ml-auto'
                            : 'bg-muted'
                        }`}
                      >
                        <p className="whitespace-pre-wrap">{message.content}</p>
                      </div>

                      {/* Citations */}
                      {message.citations && message.citations.length > 0 && (
                        <div className="mt-2 space-y-1">
                          {message.citations.map((citation, index) => (
                            <Card key={index} className="p-2 text-xs bg-blue-50 border-blue-200">
                              <div className="flex items-start gap-2">
                                <Badge variant="outline" className="text-xs">
                                  Page {citation.page}
                                </Badge>
                                <p className="flex-1 text-muted-foreground">
                                  "{citation.snippet}"
                                </p>
                                <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                                  <ExternalLink className="w-3 h-3" />
                                </Button>
                              </div>
                            </Card>
                          ))}
                        </div>
                      )}

                      <p className="text-xs text-muted-foreground mt-1">
                        {message.timestamp.toLocaleTimeString()}
                      </p>
                    </div>

                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        message.role === 'user'
                          ? 'bg-primary text-primary-foreground order-1'
                          : 'bg-muted order-2'
                      }`}
                    >
                      {message.role === 'user' ? (
                        <User className="w-4 h-4" />
                      ) : (
                        <Bot className="w-4 h-4" />
                      )}
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="bg-muted rounded-lg p-3">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-4 border-t">
              <div className="flex gap-2">
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about the PDF content..."
                  className="flex-1"
                  disabled={isLoading}
                />
                <Button onClick={sendMessage} disabled={!inputMessage.trim() || isLoading}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <MessageSquare className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Select a chat thread to continue</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}