import React, { useState } from 'react';
import { PdfViewer } from './pdf-viewer';
import { ChatInterface } from './chat-interface';
import { Button } from './ui/button';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from './ui/resizable';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { FileText, MessageSquare, SplitSquareHorizontal } from 'lucide-react';

interface StudyInterfaceProps {
  selectedPdf: string | null;
}

export function StudyInterface({ selectedPdf }: StudyInterfaceProps) {
  const [layout, setLayout] = useState<'split' | 'tabs'>('split');

  if (!selectedPdf) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center max-w-md">
          <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="mb-2">No PDF Selected</h2>
          <p className="text-muted-foreground mb-4">
            Select a PDF from Settings to start studying with AI assistance.
          </p>
        </div>
      </div>
    );
  }

  if (layout === 'tabs') {
    return (
      <div className="h-full flex flex-col">
        <div className="border-b p-4 flex items-center justify-between">
          <h2>Study: {selectedPdf}</h2>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLayout('split')}
            >
              <SplitSquareHorizontal className="w-4 h-4 mr-2" />
              Split View
            </Button>
          </div>
        </div>
        
        <Tabs defaultValue="pdf" className="flex-1 flex flex-col">
          <TabsList className="mx-4 mt-4">
            <TabsTrigger value="pdf" className="gap-2">
              <FileText className="w-4 h-4" />
              PDF
            </TabsTrigger>
            <TabsTrigger value="chat" className="gap-2">
              <MessageSquare className="w-4 h-4" />
              AI Chat
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="pdf" className="flex-1 m-4">
            <PdfViewer pdfUrl={selectedPdf} />
          </TabsContent>
          
          <TabsContent value="chat" className="flex-1 m-4">
            <ChatInterface selectedPdf={selectedPdf} />
          </TabsContent>
        </Tabs>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="border-b p-4 flex items-center justify-between">
        <h2>Study: {selectedPdf}</h2>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setLayout('tabs')}
          >
            <Tabs className="w-4 h-4 mr-2" />
            Tab View
          </Button>
        </div>
      </div>
      
      <ResizablePanelGroup direction="horizontal" className="flex-1">
        <ResizablePanel defaultSize={50} minSize={30}>
          <PdfViewer pdfUrl={selectedPdf} />
        </ResizablePanel>
        
        <ResizableHandle withHandle />
        
        <ResizablePanel defaultSize={50} minSize={30}>
          <ChatInterface selectedPdf={selectedPdf} />
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}