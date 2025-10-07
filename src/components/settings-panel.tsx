import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Upload, FileText, Trash2, Download, Settings, ExternalLink, Plus, BookOpen } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { NCERTBrowser } from './ncert-browser';

interface PDF {
  id: string;
  name: string;
  size: string;
  uploadDate: string;
  pageCount: number;
  isProcessed: boolean;
  processingProgress?: number;
}

interface SettingsPanelProps {
  onPdfSelect: (pdfId: string) => void;
  selectedPdf: string | null;
}

export function SettingsPanel({ onPdfSelect, selectedPdf }: SettingsPanelProps) {
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  // Mock PDF data including NCERT seeds
  const [pdfs, setPdfs] = useState<PDF[]>([
    {
      id: 'ncert-physics-ch3',
      name: 'NCERT Physics XI - Motion in Straight Line',
      size: '4.2 MB',
      uploadDate: '2024-10-01',
      pageCount: 45,
      isProcessed: true
    },
    {
      id: 'ncert-physics-ch4',
      name: 'NCERT Physics XI - Motion in a Plane',
      size: '3.8 MB',
      uploadDate: '2024-10-01',
      pageCount: 38,
      isProcessed: true
    },
    {
      id: 'ncert-physics-ch5',
      name: 'NCERT Physics XI - Laws of Motion',
      size: '5.1 MB',
      uploadDate: '2024-10-01',
      pageCount: 52,
      isProcessed: true
    },
    {
      id: 'user-upload-1',
      name: 'Additional Notes - Kinematics',
      size: '1.2 MB',
      uploadDate: '2024-10-05',
      pageCount: 15,
      isProcessed: false,
      processingProgress: 75
    }
  ]);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const uploadInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(uploadInterval);
          setIsUploading(false);
          
          // Add the new PDF
          const newPdf: PDF = {
            id: `upload-${Date.now()}`,
            name: file.name,
            size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
            uploadDate: new Date().toISOString().split('T')[0],
            pageCount: Math.floor(Math.random() * 50) + 10,
            isProcessed: false,
            processingProgress: 0
          };
          
          setPdfs(prev => [newPdf, ...prev]);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const deletePdf = (pdfId: string) => {
    setPdfs(prev => prev.filter(pdf => pdf.id !== pdfId));
    if (selectedPdf === pdfId) {
      onPdfSelect('');
    }
  };

  const downloadFromNCERT = () => {
    // Simulate downloading more NCERT PDFs
    const newPdfs: PDF[] = [
      {
        id: 'ncert-physics-ch6',
        name: 'NCERT Physics XI - Work, Energy and Power',
        size: '4.7 MB',
        uploadDate: new Date().toISOString().split('T')[0],
        pageCount: 41,
        isProcessed: false,
        processingProgress: 0
      }
    ];
    
    setPdfs(prev => [...newPdfs, ...prev]);
  };

  const handleNCERTBookSelect = (book: any) => {
    // Preview book functionality
    console.log('Preview book:', book);
  };

  const handleAddToLibrary = (book: any) => {
    // Convert NCERT book to PDF format and add to library
    const newPdf: PDF = {
      id: book.id,
      name: `NCERT ${book.subject} Class ${book.class} - ${book.title}`,
      size: `${(book.pages * 0.1).toFixed(1)} MB`, // Estimate size based on pages
      uploadDate: new Date().toISOString().split('T')[0],
      pageCount: book.pages,
      isProcessed: true
    };
    
    setPdfs(prev => [newPdf, ...prev]);
  };

  return (
    <div className="h-full overflow-auto p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="mb-2">Settings & PDF Management</h1>
          <p className="text-muted-foreground">
            Manage your study materials and application preferences
          </p>
        </div>

        <Tabs defaultValue="pdfs" className="space-y-6">
          <TabsList>
            <TabsTrigger value="pdfs" className="gap-2">
              <FileText className="w-4 h-4" />
              PDF Library
            </TabsTrigger>
            <TabsTrigger value="ncert" className="gap-2">
              <BookOpen className="w-4 h-4" />
              NCERT Textbooks
            </TabsTrigger>
            <TabsTrigger value="preferences" className="gap-2">
              <Settings className="w-4 h-4" />
              Preferences
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pdfs" className="space-y-6">
            {/* Upload Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="w-5 h-5" />
                  Add Study Materials
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* File Upload */}
                  <div className="space-y-2">
                    <Label>Upload PDF</Label>
                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                      <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground mb-2">
                        Drop PDF files here or click to browse
                      </p>
                      <Input
                        type="file"
                        accept=".pdf"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="pdf-upload"
                      />
                      <Button asChild variant="outline" size="sm">
                        <label htmlFor="pdf-upload" className="cursor-pointer">
                          Select Files
                        </label>
                      </Button>
                    </div>
                  </div>

                  {/* NCERT Download */}
                  <div className="space-y-2">
                    <Label>NCERT Textbooks</Label>
                    <div className="border rounded-lg p-6 text-center bg-blue-50">
                      <ExternalLink className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                      <p className="text-sm text-blue-700 mb-2">
                        Download official NCERT textbooks
                      </p>
                      <Button onClick={downloadFromNCERT} variant="outline" size="sm" className="gap-2">
                        <Plus className="w-4 h-4" />
                        Browse NCERT
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Upload Progress */}
                {isUploading && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Uploading...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <Progress value={uploadProgress} />
                  </div>
                )}
              </CardContent>
            </Card>

            {/* PDF Library */}
            <Card>
              <CardHeader>
                <CardTitle>Your PDF Library</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {pdfs.map((pdf) => (
                    <div
                      key={pdf.id}
                      className={`p-4 border rounded-lg transition-colors ${
                        selectedPdf === pdf.id ? 'border-primary bg-primary/5' : 'hover:bg-muted/50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 flex-1">
                          <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-red-600" />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm truncate">{pdf.name}</h4>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                              <span>{pdf.size}</span>
                              <span>{pdf.pageCount} pages</span>
                              <span>Added {new Date(pdf.uploadDate).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {!pdf.isProcessed && (
                            <div className="text-right">
                              <p className="text-xs text-muted-foreground">Processing...</p>
                              <Progress value={pdf.processingProgress || 0} className="w-20 h-1" />
                            </div>
                          )}
                          
                          {pdf.isProcessed && (
                            <Badge variant="secondary" className="text-xs">
                              Ready
                            </Badge>
                          )}

                          <Button
                            size="sm"
                            variant={selectedPdf === pdf.id ? "default" : "outline"}
                            onClick={() => onPdfSelect(pdf.id)}
                            disabled={!pdf.isProcessed}
                          >
                            {selectedPdf === pdf.id ? 'Selected' : 'Select'}
                          </Button>

                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => deletePdf(pdf.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {pdfs.length === 0 && (
                  <div className="text-center py-8">
                    <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No PDFs uploaded yet</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ncert" className="space-y-6">
            <NCERTBrowser 
              onBookSelect={handleNCERTBookSelect}
              onAddToLibrary={handleAddToLibrary}
            />
          </TabsContent>

          <TabsContent value="preferences" className="space-y-6">
            {/* AI Settings */}
            <Card>
              <CardHeader>
                <CardTitle>AI Assistant Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Response Style</Label>
                  <select className="w-full p-2 border border-input bg-background rounded-md">
                    <option>Detailed explanations</option>
                    <option>Concise answers</option>
                    <option>Beginner-friendly</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label>Language</Label>
                  <select className="w-full p-2 border border-input bg-background rounded-md">
                    <option>English</option>
                    <option>Hindi</option>
                    <option>Tamil</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            {/* Quiz Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Quiz Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Default Quiz Length</Label>
                  <select className="w-full p-2 border border-input bg-background rounded-md">
                    <option>5 questions</option>
                    <option>10 questions</option>
                    <option>20 questions</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label>Preferred Question Types</Label>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" defaultChecked />
                      <span className="text-sm">Multiple Choice Questions (MCQ)</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" defaultChecked />
                      <span className="text-sm">Short Answer Questions (SAQ)</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" />
                      <span className="text-sm">Long Answer Questions (LAQ)</span>
                    </label>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Data & Privacy */}
            <Card>
              <CardHeader>
                <CardTitle>Data & Privacy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Data Retention</Label>
                  <p className="text-sm text-muted-foreground">
                    Your quiz attempts and chat history are stored locally and can be exported or deleted.
                  </p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export Data
                    </Button>
                    <Button variant="destructive" size="sm">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Clear All Data
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}