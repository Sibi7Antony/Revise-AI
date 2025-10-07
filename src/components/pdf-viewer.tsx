import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ZoomIn, ZoomOut, RotateCcw, Download, FileText } from 'lucide-react';

interface PdfViewerProps {
  pdfUrl: string;
}

export function PdfViewer({ pdfUrl }: PdfViewerProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages] = useState(120); // Mock total pages
  const [zoom, setZoom] = useState(100);

  // Mock PDF content - in real implementation, would use pdf.js
  const handleZoomIn = () => setZoom(prev => Math.min(prev + 25, 200));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 25, 50));
  const handleReset = () => setZoom(100);

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* PDF Toolbar */}
      <div className="border-b bg-white p-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleZoomOut}>
            <ZoomOut className="w-4 h-4" />
          </Button>
          <span className="text-sm min-w-16 text-center">{zoom}%</span>
          <Button variant="outline" size="sm" onClick={handleZoomIn}>
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm">Page</span>
          <Input
            type="number"
            value={currentPage}
            onChange={(e) => setCurrentPage(Number(e.target.value))}
            className="w-16 h-8"
            min={1}
            max={totalPages}
          />
          <span className="text-sm">of {totalPages}</span>
        </div>

        <Button variant="outline" size="sm">
          <Download className="w-4 h-4 mr-2" />
          Download
        </Button>
      </div>

      {/* PDF Content */}
      <div className="flex-1 overflow-auto p-4">
        <div className="max-w-4xl mx-auto">
          {/* Mock PDF page */}
          <div 
            className="bg-white shadow-lg border mb-4 mx-auto"
            style={{ 
              width: `${(8.5 * 96 * zoom) / 100}px`, 
              height: `${(11 * 96 * zoom) / 100}px` 
            }}
          >
            <div className="p-8 h-full flex flex-col">
              <div className="border-b pb-4 mb-6">
                <h1 className="text-2xl mb-2">NCERT Physics Class XI</h1>
                <h2 className="text-lg text-gray-600">Chapter 3: Motion in a Straight Line</h2>
              </div>
              
              <div className="space-y-4 text-justify">
                <h3 className="text-lg">3.1 Introduction</h3>
                <p>
                  Motion is one of the most fundamental concepts in physics. In everyday life, 
                  we observe various kinds of motions. You walk to your school, your teacher 
                  writes on the blackboard, birds fly in the sky, fish swim in water, and so on.
                </p>
                
                <p>
                  The motion of an object is represented by specifying how its position changes 
                  with time. In this chapter, we shall learn how to describe the motion of an 
                  object along a straight line and introduce the important concepts of velocity 
                  and acceleration.
                </p>

                <h3 className="text-lg">3.2 Position, Path Length and Displacement</h3>
                <p>
                  To describe motion, we need to specify the position of the object. The 
                  position of an object is specified with respect to a convenient frame of 
                  reference. In most cases, this frame of reference will be the earth itself.
                </p>

                <div className="bg-blue-50 p-4 rounded border-l-4 border-blue-400">
                  <p className="font-medium">Key Point:</p>
                  <p>Displacement is the shortest distance between initial and final positions.</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Page indicator */}
          <div className="text-center text-sm text-gray-500 mb-4">
            Page {currentPage} of {totalPages}
          </div>
        </div>
      </div>
    </div>
  );
}