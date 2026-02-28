"use client";

import { useState } from 'react';
import { MOCK_SUBJECTS, INITIAL_CLEARANCES, MOCK_USERS } from '@/lib/store';
import { ClearanceRequest, ClearanceStatus } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/status-badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Search, Bell, LogOut, CheckCircle, XCircle, FileText, Filter, Users, Eye, Landmark } from 'lucide-react';
import Link from 'next/link';

export default function InstructorDashboard() {
  const [requests, setRequests] = useState<ClearanceRequest[]>(INITIAL_CLEARANCES);
  const [activeTab, setActiveTab] = useState<'pending' | 'all'>('pending');
  const [selectedRequest, setSelectedRequest] = useState<ClearanceRequest | null>(null);
  const [remark, setRemark] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRequests = requests.filter(req => {
    const matchesSearch = req.studentName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          req.subjectName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'pending' ? req.status === 'pending' : true;
    return matchesSearch && matchesTab;
  });

  const handleDecision = (decision: ClearanceStatus) => {
    if (!selectedRequest) return;

    setRequests(prev => prev.map(req => 
      req.id === selectedRequest.id 
        ? { ...req, status: decision, remarks: remark, updatedAt: new Date().toISOString() } 
        : req
    ));
    setSelectedRequest(null);
    setRemark('');
  };

  const approveAll = () => {
    setRequests(prev => prev.map(req => 
      req.status === 'pending' ? { ...req, status: 'approved', updatedAt: new Date().toISOString() } : req
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 w-full border-b bg-card/80 backdrop-blur-md shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-2 rounded-lg shadow-md shadow-primary/20">
              <Landmark className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-extrabold text-xl text-foreground tracking-tight">ClearPath <span className="text-primary font-medium">Faculty</span></span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative text-muted-foreground">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full" />
            </Button>
            <div className="hidden md:flex flex-col items-end border-l pl-4 border-border ml-2">
              <p className="text-sm font-bold text-foreground leading-none">Dr. Smith</p>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-1">Department of CS</p>
            </div>
            <Link href="/">
              <Button variant="ghost" size="icon">
                <LogOut className="w-5 h-5 text-muted-foreground" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Faculty Evaluation</h1>
            <p className="text-muted-foreground text-lg">Review and validate student clearance submissions for evaluation.</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={approveAll} variant="outline" className="border-2 font-bold hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-all">
              Bulk Approve All
            </Button>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between p-4 bg-muted/40 rounded-xl border-2 border-primary/5">
          <div className="flex p-1 bg-muted rounded-lg w-full md:w-auto border shadow-inner">
            <Button 
              variant={activeTab === 'pending' ? 'default' : 'ghost'} 
              size="sm"
              onClick={() => setActiveTab('pending')}
              className="flex-1 md:flex-none font-bold"
            >
              Pending ({requests.filter(r => r.status === 'pending').length})
            </Button>
            <Button 
              variant={activeTab === 'all' ? 'default' : 'ghost'} 
              size="sm"
              onClick={() => setActiveTab('all')}
              className="flex-1 md:flex-none font-bold"
            >
              All Students
            </Button>
          </div>
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Filter by name, ID or course..." 
              className="pl-10 h-11 border-2 focus:border-primary transition-all font-medium"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Requests List */}
        <div className="grid gap-4">
          {filteredRequests.length > 0 ? (
            filteredRequests.map(req => (
              <Card key={req.id} className="group hover:border-primary/20 hover:shadow-lg transition-all duration-300 border-2 border-transparent">
                <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary font-black text-xl border-2 border-primary/5">
                      {req.studentName.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-xl text-foreground tracking-tight">{req.studentName}</h3>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-sm font-bold text-primary px-2 py-0.5 bg-primary/5 rounded-md border border-primary/10 tracking-tight">{req.subjectName}</span>
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">• Updated {new Date(req.updatedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 bg-muted/30 p-2 rounded-xl border border-primary/5">
                    <StatusBadge status={req.status} />
                    
                    <Dialog open={!!selectedRequest && selectedRequest.id === req.id} onOpenChange={(open) => !open && setSelectedRequest(null)}>
                      <DialogTrigger asChild>
                        <Button variant="default" size="sm" className="font-bold gap-2 px-6" onClick={() => setSelectedRequest(req)}>
                          <Eye className="w-4 h-4" />
                          Evaluate
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-xl">
                        <DialogHeader>
                          <DialogTitle className="text-2xl font-black tracking-tight">Academic Evaluation</DialogTitle>
                          <DialogDescription className="font-bold text-primary uppercase tracking-widest text-[10px]">
                            Student: {req.studentName} • {req.subjectName}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-6 py-6">
                          <div className="space-y-3">
                            <Label className="font-black text-xs uppercase tracking-wider text-muted-foreground">Submission Evidence</Label>
                            <div className="bg-muted/50 rounded-2xl p-5 flex items-center justify-between border-2 border-primary/5">
                              <div className="flex items-center gap-4">
                                <div className="p-3 bg-background rounded-xl shadow-sm border">
                                  <FileText className="w-8 h-8 text-primary" />
                                </div>
                                <div>
                                  <p className="font-bold text-sm text-foreground">{req.proofName || 'Project_Submission_v1.pdf'}</p>
                                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Document Evidence</p>
                                </div>
                              </div>
                              <Button variant="outline" size="sm" className="font-bold border-2">Download</Button>
                            </div>
                          </div>
                          <div className="space-y-3">
                            <Label htmlFor="remarks" className="font-black text-xs uppercase tracking-wider text-muted-foreground">Evaluation Feedback (Optional)</Label>
                            <Textarea 
                              id="remarks" 
                              placeholder="Provide constructive feedback for the student if requirements are incomplete..."
                              className="min-h-[120px] border-2 focus:border-primary transition-all font-medium p-4"
                              value={remark}
                              onChange={(e) => setRemark(e.target.value)}
                            />
                          </div>
                        </div>
                        <DialogFooter className="flex sm:justify-between gap-3 border-t pt-6">
                          <Button 
                            variant="destructive" 
                            className="flex-1 h-12 font-bold text-lg gap-2"
                            onClick={() => handleDecision('denied')}
                          >
                            <XCircle className="w-5 h-5" />
                            Deny
                          </Button>
                          <Button 
                            className="flex-1 h-12 font-bold text-lg bg-emerald-600 hover:bg-emerald-700 shadow-xl shadow-emerald-200/50 gap-2"
                            onClick={() => handleDecision('approved')}
                          >
                            <CheckCircle className="w-5 h-5" />
                            Validate
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <div className="text-center py-24 bg-card rounded-3xl border-2 border-dashed border-primary/10 shadow-sm">
              <div className="bg-primary/5 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Filter className="w-10 h-10 text-primary/20" />
              </div>
              <h3 className="text-2xl font-black tracking-tight text-foreground">No Pending Evaluations</h3>
              <p className="text-muted-foreground font-medium mt-2 max-w-sm mx-auto">Your evaluation queue is currently empty. All student filings have been processed.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}