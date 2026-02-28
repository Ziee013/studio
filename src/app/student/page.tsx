"use client";

import { useState } from 'react';
import { MOCK_OFFICES, INITIAL_CLEARANCES } from '@/lib/store';
import { ClearanceRequest } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/status-badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { FileUp, Bell, LogOut, ChevronRight, FileText, Clock, ShieldCheck, GraduationCap, Calendar } from 'lucide-react';
import Link from 'next/link';

export default function StudentDashboard() {
  const [clearances, setClearances] = useState<ClearanceRequest[]>(INITIAL_CLEARANCES);
  const [isRequestOpen, setIsRequestOpen] = useState(false);
  const [selectedOffice, setSelectedOffice] = useState<string>('');
  const [deadlineDays] = useState(7);

  const stats = {
    total: MOCK_OFFICES.length,
    cleared: clearances.filter(c => c.status === 'approved').length,
    pending: clearances.filter(c => c.status === 'pending').length,
  };

  const progress = (stats.cleared / stats.total) * 100;

  const handleRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOffice) return;

    const office = MOCK_OFFICES.find(s => s.id === selectedOffice);
    if (!office) return;

    const newRequest: ClearanceRequest = {
      id: `c${Date.now()}`,
      studentId: 's1',
      studentName: 'John Doe',
      subjectId: office.id,
      subjectName: office.name,
      status: 'pending',
      updatedAt: new Date().toISOString(),
      proofName: 'Clearance_Document.pdf'
    };

    setClearances([...clearances.filter(c => c.subjectId !== office.id), newRequest]);
    setIsRequestOpen(false);
    setSelectedOffice('');
  };

  const getStatusForOffice = (officeId: string) => {
    return clearances.find(c => c.subjectId === officeId);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 w-full border-b bg-card/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-2 rounded-lg shadow-md shadow-primary/20">
              <GraduationCap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-extrabold text-xl text-foreground tracking-tight">ClearPath <span className="text-primary font-medium">Student</span></span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative text-muted-foreground">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full" />
            </Button>
            <div className="hidden md:flex flex-col items-end border-l pl-4 border-border ml-2">
              <p className="text-sm font-bold text-foreground leading-none">John Doe</p>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-1">ID: 2021-00123</p>
            </div>
            <Link href="/">
              <Button variant="ghost" size="icon" title="Logout">
                <LogOut className="w-5 h-5 text-muted-foreground" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl space-y-8">
        {/* Welcome & Deadline Section */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 flex flex-col justify-center space-y-2">
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Student Portal</h1>
            <p className="text-muted-foreground text-lg">Academic Clearance Status • Semester Finals</p>
          </div>
          <Card className="bg-primary border-none shadow-xl shadow-primary/20 overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Clock className="w-24 h-24" />
            </div>
            <CardContent className="pt-6">
              <div className="flex justify-between items-start relative z-10">
                <div className="space-y-1">
                  <p className="text-primary-foreground/70 text-[10px] font-bold uppercase tracking-widest">Filing Period Ends</p>
                  <p className="text-4xl font-black text-primary-foreground tracking-tighter">{deadlineDays} Days Left</p>
                </div>
                <div className="p-2 bg-white/10 rounded-lg">
                  <Calendar className="w-5 h-5 text-primary-foreground" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Progress Card */}
        <Card className="border-2 border-primary/5 shadow-sm overflow-hidden bg-card">
          <div className="h-3 bg-muted">
            <div 
              className="h-full bg-primary transition-all duration-1000 ease-out" 
              style={{ width: `${progress}%` }}
            />
          </div>
          <CardHeader className="flex flex-row items-center justify-between py-6">
            <div className="space-y-1">
              <CardTitle className="text-xl font-bold tracking-tight">University Clearance Progress</CardTitle>
              <CardDescription className="text-sm font-medium">Verification Status: {stats.cleared} Cleared / {stats.total} Total Departments</CardDescription>
            </div>
            <div className="text-4xl font-black text-primary tracking-tighter">{Math.round(progress)}%</div>
          </CardHeader>
        </Card>

        {/* Requirements Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b pb-4 border-primary/10">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Departmental Requirements</h2>
            <Dialog open={isRequestOpen} onOpenChange={setIsRequestOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary font-bold shadow-lg shadow-primary/20 px-6 gap-2">
                  <FileUp className="w-4 h-4" />
                  File for Clearance
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <form onSubmit={handleRequest}>
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-bold">Clearance Submission</DialogTitle>
                    <DialogDescription className="font-medium">
                      Select the university office and attach the required proof of compliance.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="office" className="font-bold text-xs uppercase tracking-wider text-muted-foreground">Office / Department</Label>
                      <select 
                        id="office"
                        className="w-full h-11 px-3 rounded-md border-2 border-input bg-background font-medium focus:border-primary outline-none transition-all"
                        value={selectedOffice}
                        onChange={(e) => setSelectedOffice(e.target.value)}
                        required
                      >
                        <option value="">Select Office...</option>
                        {MOCK_OFFICES.map(s => (
                          <option key={s.id} value={s.id}>{s.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label className="font-bold text-xs uppercase tracking-wider text-muted-foreground">Verification Proof (PDF/Image)</Label>
                      <div className="border-2 border-dashed border-primary/20 rounded-xl p-8 flex flex-col items-center justify-center gap-2 hover:bg-primary/5 transition-all cursor-pointer group">
                        <FileUp className="w-10 h-10 text-primary/40 group-hover:text-primary transition-colors" />
                        <p className="text-sm font-bold text-muted-foreground group-hover:text-primary transition-colors">
                          Click to upload or drag files
                        </p>
                      </div>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit" className="w-full h-12 font-bold text-lg">Submit for Approval</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MOCK_OFFICES.map(office => {
              const req = getStatusForOffice(office.id);
              return (
                <Card key={office.id} className="border-2 border-transparent hover:border-primary/20 hover:shadow-xl transition-all duration-300 group overflow-hidden bg-card/50 backdrop-blur-sm">
                  <CardHeader className="pb-4 border-b border-primary/5">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <CardTitle className="text-lg font-bold group-hover:text-primary transition-colors">
                          {office.name}
                        </CardTitle>
                        <CardDescription className="font-bold text-xs uppercase tracking-widest text-muted-foreground">Signatory: {office.signatoryName}</CardDescription>
                      </div>
                      <StatusBadge status={req?.status || 'not_started'} />
                    </div>
                  </CardHeader>
                  <CardContent className="py-4 text-sm font-medium min-h-[80px]">
                    {req?.remarks ? (
                      <div className="p-4 bg-primary/5 rounded-lg border border-primary/10 flex gap-3 italic">
                        <FileText className="w-5 h-5 text-primary/60 shrink-0" />
                        <div className="space-y-1">
                          <p className="text-[10px] font-black uppercase text-primary tracking-widest not-italic">Office Feedback</p>
                          <p className="text-foreground/80 leading-relaxed text-sm">"{req.remarks}"</p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <Clock className="w-4 h-4 opacity-50" />
                        <p>
                          {req?.status === 'pending' ? 'Evaluation in progress.' : 
                           req?.status === 'approved' ? 'Clearance requirements satisfied.' :
                           'No filing submitted for this department.'}
                        </p>
                      </div>
                    )}
                  </CardContent>
                  <CardFooter className="pt-2 flex justify-between items-center bg-muted/30 py-3">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                      Last Update: {req ? new Date(req.updatedAt).toLocaleDateString() : 'Never'}
                    </p>
                    {req?.status === 'approved' && (
                      <Button variant="ghost" size="sm" className="h-7 text-[10px] font-black uppercase tracking-widest text-primary hover:bg-primary/10 gap-1 pr-0">
                        View Signature <ChevronRight className="w-3 h-3" />
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Completion Milestone */}
        {stats.cleared === stats.total && stats.total > 0 && (
          <div className="bg-primary/5 border-2 border-primary/10 p-12 rounded-3xl text-center space-y-6 shadow-2xl shadow-primary/5 animate-in fade-in zoom-in duration-1000">
            <div className="inline-block p-6 bg-primary rounded-full shadow-xl shadow-primary/30">
              <ShieldCheck className="w-16 h-16 text-primary-foreground" />
            </div>
            <div className="space-y-2">
              <h2 className="text-4xl font-black text-foreground tracking-tighter">Full University Clearance Issued</h2>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto font-medium">
                All departments have verified your eligibility. Your official clearance certificate for the current semester is now active.
              </p>
            </div>
            <Button className="bg-primary text-primary-foreground font-black px-12 h-14 text-lg shadow-xl shadow-primary/20 hover:scale-105 transition-transform">
              Download Official Certificate
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
