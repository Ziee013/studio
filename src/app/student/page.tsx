
"use client";

import { useState, useEffect } from 'react';
import { MOCK_SUBJECTS, INITIAL_CLEARANCES } from '@/lib/store';
import { ClearanceRequest, Subject } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/status-badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { FileUp, Search, Bell, LogOut, ChevronRight, FileText, Clock, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function StudentDashboard() {
  const [clearances, setClearances] = useState<ClearanceRequest[]>(INITIAL_CLEARANCES);
  const [isRequestOpen, setIsRequestOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<string>('');
  const [deadlineDays, setDeadlineDays] = useState(7);

  const stats = {
    total: MOCK_SUBJECTS.length,
    cleared: clearances.filter(c => c.status === 'approved').length,
    pending: clearances.filter(c => c.status === 'pending').length,
  };

  const progress = (stats.cleared / stats.total) * 100;

  const handleRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSubject) return;

    const subject = MOCK_SUBJECTS.find(s => s.id === selectedSubject);
    if (!subject) return;

    const newRequest: ClearanceRequest = {
      id: `c${Date.now()}`,
      studentId: 's1',
      studentName: 'John Doe',
      subjectId: subject.id,
      subjectName: subject.name,
      status: 'pending',
      updatedAt: new Date().toISOString(),
      proofName: 'Submission_Proof.pdf'
    };

    setClearances([...clearances.filter(c => c.subjectId !== subject.id), newRequest]);
    setIsRequestOpen(false);
    setSelectedSubject('');
  };

  const getStatusForSubject = (subjectId: string) => {
    return clearances.find(c => c.subjectId === subjectId);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 w-full border-b bg-card/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <FileUp className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl text-primary font-headline">ClearPath</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
            </Button>
            <div className="hidden md:block text-right">
              <p className="text-sm font-semibold">John Doe</p>
              <p className="text-xs text-muted-foreground">ID: 2021-00123</p>
            </div>
            <Link href="/">
              <Button variant="ghost" size="icon">
                <LogOut className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl space-y-8">
        {/* Welcome Section */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-2">
            <h1 className="text-3xl font-bold font-headline">Welcome back, John</h1>
            <p className="text-muted-foreground">Track your final clearance status and complete missing requirements.</p>
          </div>
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="pt-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-primary-foreground/80 text-sm font-medium">Deadline Countdown</p>
                  <p className="text-3xl font-bold mt-1">{deadlineDays} Days Left</p>
                </div>
                <Clock className="w-6 h-6 opacity-80" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Progress Card */}
        <Card className="border-none shadow-md overflow-hidden bg-card">
          <div className="h-2 bg-muted">
            <div 
              className="h-full bg-secondary transition-all duration-1000" 
              style={{ width: `${progress}%` }}
            />
          </div>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div className="space-y-1">
              <CardTitle className="text-lg">Overall Progress</CardTitle>
              <CardDescription>You have cleared {stats.cleared} out of {stats.total} subjects.</CardDescription>
            </div>
            <div className="text-3xl font-bold text-secondary">{Math.round(progress)}%</div>
          </CardHeader>
        </Card>

        {/* Subjects Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Your Subjects</h2>
            <Dialog open={isRequestOpen} onOpenChange={setIsRequestOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary gap-2">
                  <FileUp className="w-4 h-4" />
                  Request Clearance
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <form onSubmit={handleRequest}>
                  <DialogHeader>
                    <DialogTitle>New Clearance Request</DialogTitle>
                    <DialogDescription>
                      Select a subject and upload your proof of completion.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <select 
                        id="subject"
                        className="w-full h-10 px-3 rounded-md border border-input bg-background"
                        value={selectedSubject}
                        onChange={(e) => setSelectedSubject(e.target.value)}
                        required
                      >
                        <option value="">Select Subject</option>
                        {MOCK_SUBJECTS.map(s => (
                          <option key={s.id} value={s.id}>{s.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="proof">Upload Proof (PDF/Image)</Label>
                      <div className="border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center gap-2 hover:bg-muted/50 transition-colors cursor-pointer">
                        <FileUp className="w-8 h-8 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground text-center">
                          Click or drag file to upload
                        </p>
                      </div>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit" className="w-full">Submit Request</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MOCK_SUBJECTS.map(subject => {
              const req = getStatusForSubject(subject.id);
              return (
                <Card key={subject.id} className="hover:shadow-lg transition-all group overflow-hidden">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <CardTitle className="text-lg group-hover:text-primary transition-colors">
                          {subject.name}
                        </CardTitle>
                        <CardDescription>{subject.instructorName}</CardDescription>
                      </div>
                      <StatusBadge status={req?.status || 'not_started'} />
                    </div>
                  </CardHeader>
                  <CardContent className="pb-3 text-sm">
                    {req?.remarks ? (
                      <div className="p-3 bg-muted rounded-lg border flex gap-2">
                        <FileText className="w-4 h-4 mt-0.5 text-muted-foreground" />
                        <div>
                          <p className="font-semibold text-xs uppercase text-muted-foreground tracking-wider mb-1">Instructor Note</p>
                          <p>{req.remarks}</p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-muted-foreground">
                        {req?.status === 'pending' ? 'Your request is currently under review.' : 
                         req?.status === 'approved' ? 'All requirements met for this subject.' :
                         'No clearance request submitted yet.'}
                      </p>
                    )}
                  </CardContent>
                  <CardFooter className="pt-0 flex justify-between">
                    <p className="text-xs text-muted-foreground">
                      Last Updated: {req ? new Date(req.updatedAt).toLocaleDateString() : 'N/A'}
                    </p>
                    {req?.status === 'approved' && (
                      <Button variant="ghost" size="sm" className="h-8 text-xs text-primary gap-1">
                        Download Cert <ChevronRight className="w-3 h-3" />
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Footer Actions */}
        {stats.cleared === stats.total && stats.total > 0 && (
          <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-2xl text-center space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="inline-block p-4 bg-emerald-100 rounded-full mb-2">
              <ShieldCheck className="w-12 h-12 text-emerald-600" />
            </div>
            <h2 className="text-2xl font-bold text-emerald-900">Congratulations!</h2>
            <p className="text-emerald-700 max-w-md mx-auto">
              You have been cleared for all subjects. You can now download your official digital clearance certificate.
            </p>
            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 h-12">
              Generate Digital Certificate
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
