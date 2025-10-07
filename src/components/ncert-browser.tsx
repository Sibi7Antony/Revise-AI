import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Search, BookOpen, Download, ExternalLink, Filter, ChevronRight, FileText, Users, Calendar, BarChart3 } from 'lucide-react';

interface NCERTBook {
  id: string;
  title: string;
  subject: string;
  class: number;
  chapters: number;
  pages: number;
  language: string;
  year: string;
  description: string;
  topics: string[];
  downloadUrl?: string;
  thumbnailUrl?: string;
}

interface NCERTBrowserProps {
  onBookSelect: (book: NCERTBook) => void;
  onAddToLibrary: (book: NCERTBook) => void;
}

export function NCERTBrowser({ onBookSelect, onAddToLibrary }: NCERTBrowserProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState<string>('all');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [downloadingBooks, setDownloadingBooks] = useState<Set<string>>(new Set());
  const [downloadProgress, setDownloadProgress] = useState<{ [key: string]: number }>({});

  // Mock NCERT book data
  const [books] = useState<NCERTBook[]>([
    {
      id: 'ncert-physics-11',
      title: 'Physics Part-I',
      subject: 'Physics',
      class: 11,
      chapters: 8,
      pages: 198,
      language: 'English',
      year: '2024',
      description: 'Covers fundamental concepts of physics including kinematics, laws of motion, work energy and power.',
      topics: ['Motion in Straight Line', 'Motion in Plane', 'Laws of Motion', 'Work Energy Power', 'Rotational Motion', 'Gravitation', 'Mechanical Properties', 'Thermal Properties'],
      thumbnailUrl: 'https://images.unsplash.com/photo-1635372722656-389f87a941b7?w=300&h=400&fit=crop'
    },
    {
      id: 'ncert-physics-12',
      title: 'Physics Part-II',
      subject: 'Physics',
      class: 12,
      chapters: 9,
      pages: 232,
      language: 'English',
      year: '2024',
      description: 'Advanced physics concepts including electrostatics, current electricity, magnetism, and modern physics.',
      topics: ['Electric Charges', 'Electrostatic Potential', 'Current Electricity', 'Magnetic Effects', 'Magnetism', 'Electromagnetic Induction', 'Alternating Current', 'Electromagnetic Waves', 'Ray Optics'],
      thumbnailUrl: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=300&h=400&fit=crop'
    },
    {
      id: 'ncert-chemistry-11',
      title: 'Chemistry Part-I',
      subject: 'Chemistry',
      class: 11,
      chapters: 7,
      pages: 174,
      language: 'English',
      year: '2024',
      description: 'Fundamental chemistry concepts including atomic structure, chemical bonding, and thermodynamics.',
      topics: ['Atomic Structure', 'Classification of Elements', 'Chemical Bonding', 'States of Matter', 'Thermodynamics', 'Equilibrium', 'Redox Reactions'],
      thumbnailUrl: 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?w=300&h=400&fit=crop'
    },
    {
      id: 'ncert-mathematics-11',
      title: 'Mathematics',
      subject: 'Mathematics',
      class: 11,
      chapters: 16,
      pages: 285,
      language: 'English',
      year: '2024',
      description: 'Comprehensive mathematics covering algebra, trigonometry, coordinate geometry, and calculus.',
      topics: ['Sets', 'Relations Functions', 'Trigonometric Functions', 'Complex Numbers', 'Linear Inequalities', 'Permutations', 'Binomial Theorem', 'Sequences Series', 'Straight Lines', 'Conic Sections', 'Limits Derivatives', 'Mathematical Reasoning', 'Statistics', 'Probability'],
      thumbnailUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=300&h=400&fit=crop'
    },
    {
      id: 'ncert-biology-11',
      title: 'Biology',
      subject: 'Biology',
      class: 11,
      chapters: 22,
      pages: 365,
      language: 'English',
      year: '2024',
      description: 'Comprehensive study of living organisms, from cell structure to plant and animal physiology.',
      topics: ['Living World', 'Biological Classification', 'Plant Kingdom', 'Animal Kingdom', 'Morphology Flowering Plants', 'Anatomy Flowering Plants', 'Structural Organisation Animals', 'Cell Unit Life', 'Cell Cycle', 'Transport Plants', 'Mineral Nutrition', 'Photosynthesis', 'Respiration Plants', 'Plant Growth Development', 'Digestion Absorption', 'Breathing Exchange Gases', 'Body Fluids Circulation', 'Excretory Products', 'Locomotion Movement', 'Neural Control Coordination', 'Chemical Coordination'],
      thumbnailUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=400&fit=crop'
    },
    {
      id: 'ncert-physics-9',
      title: 'Science - Physics',
      subject: 'Physics',
      class: 9,
      chapters: 5,
      pages: 98,
      language: 'English',
      year: '2024',
      description: 'Introduction to physics concepts for grade 9 students.',
      topics: ['Motion', 'Force and Laws of Motion', 'Gravitation', 'Work and Energy', 'Sound'],
      thumbnailUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop'
    }
  ]);

  const classes = [9, 10, 11, 12];
  const subjects = ['Physics', 'Chemistry', 'Mathematics', 'Biology'];

  const filteredBooks = books.filter(book => {
    const matchesSearch = searchQuery === '' || 
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.topics.some(topic => topic.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesClass = selectedClass === 'all' || book.class.toString() === selectedClass;
    const matchesSubject = selectedSubject === 'all' || book.subject === selectedSubject;
    
    return matchesSearch && matchesClass && matchesSubject;
  });

  const handleDownload = async (book: NCERTBook) => {
    setDownloadingBooks(prev => new Set(prev).add(book.id));
    setDownloadProgress(prev => ({ ...prev, [book.id]: 0 }));

    // Simulate downloading all pages with progress
    const downloadInterval = setInterval(() => {
      setDownloadProgress(prev => {
        const currentProgress = prev[book.id] || 0;
        if (currentProgress >= 100) {
          clearInterval(downloadInterval);
          setDownloadingBooks(prevSet => {
            const newSet = new Set(prevSet);
            newSet.delete(book.id);
            return newSet;
          });
          
          // Add to PDF library with all pages
          onAddToLibrary({
            ...book,
            downloadUrl: `mock-download-url-${book.id}.pdf`
          });
          
          return prev;
        }
        return { ...prev, [book.id]: currentProgress + 5 };
      });
    }, 100);
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            NCERT Textbook Browser
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search books, subjects, or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Filters:</span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-sm">Class:</span>
              <select 
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="text-sm border border-input bg-background rounded px-2 py-1"
              >
                <option value="all">All Classes</option>
                {classes.map(cls => (
                  <option key={cls} value={cls.toString()}>Class {cls}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm">Subject:</span>
              <select 
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="text-sm border border-input bg-background rounded px-2 py-1"
              >
                <option value="all">All Subjects</option>
                {subjects.map(subject => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Results Count */}
          <div className="text-sm text-muted-foreground">
            Found {filteredBooks.length} textbook{filteredBooks.length !== 1 ? 's' : ''}
          </div>
        </CardContent>
      </Card>

      {/* Books Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredBooks.map((book) => (
          <Card key={book.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-[3/4] bg-gradient-to-br from-primary/10 to-primary/5 relative overflow-hidden">
              {book.thumbnailUrl && (
                <img 
                  src={book.thumbnailUrl} 
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
              )}
              <div className="absolute top-2 right-2">
                <Badge variant="secondary" className="text-xs">
                  Class {book.class}
                </Badge>
              </div>
            </div>
            
            <CardContent className="p-4">
              <div className="space-y-3">
                <div>
                  <h3 className="text-sm mb-1">{book.title}</h3>
                  <Badge variant="outline" className="text-xs">
                    {book.subject}
                  </Badge>
                </div>

                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <FileText className="w-3 h-3" />
                    <span>{book.pages} pages</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <BarChart3 className="w-3 h-3" />
                    <span>{book.chapters} chapters</span>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground">
                  {book.description.length > 80 ? book.description.substring(0, 80) + '...' : book.description}
                </p>

                {/* Topics Preview */}
                <div className="space-y-2">
                  <span className="text-xs text-muted-foreground">Key Topics:</span>
                  <div className="flex flex-wrap gap-1">
                    {book.topics.slice(0, 3).map((topic, index) => (
                      <Badge key={index} variant="secondary" className="text-xs py-0 px-1">
                        {topic}
                      </Badge>
                    ))}
                    {book.topics.length > 3 && (
                      <Badge variant="secondary" className="text-xs py-0 px-1">
                        +{book.topics.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Download Progress */}
                {downloadingBooks.has(book.id) && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Downloading all pages...</span>
                      <span>{downloadProgress[book.id] || 0}%</span>
                    </div>
                    <Progress value={downloadProgress[book.id] || 0} className="h-1" />
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => handleDownload(book)}
                    disabled={downloadingBooks.has(book.id)}
                    className="flex-1 gap-1"
                  >
                    <Download className="w-3 h-3" />
                    {downloadingBooks.has(book.id) ? 'Downloading...' : 'Add to Library'}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onBookSelect(book)}
                    className="gap-1"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Preview
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg mb-2">No textbooks found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search terms or filters
            </p>
            <Button variant="outline" onClick={() => {
              setSearchQuery('');
              setSelectedClass('all');
              setSelectedSubject('all');
            }}>
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}