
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
import { Search, Bell, LogOut, CheckCircle, XCircle, FileText, Filter, Users, Eye } from 'lucide-react';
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
      <header className="sticky top-0 z-10 w-full border-b bg-card/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-accent p-1.5 rounded-lg">
              <Users className="w-5 h-5 text-accent-foreground" />
            </div>
            <span className="font-bold text-xl text-accent font-headline">ClearPath Faculty</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
            </Button>
            <div className="hidden md:block text-right">
              <p className="text-sm font-semibold">Dr. Smith</p>
              <p className="text-xs text-muted-foreground">Department of CS</p>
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
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold font-headline">Instructor Dashboard</h1>
            <p className="text-muted-foreground">Manage and review student clearance requests for your assigned subjects.</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={approveAll} variant="outline" className="border-emerald-200 text-emerald-700 hover:bg-emerald-50">
              Bulk Approve All
            </Button>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex p-1 bg-muted rounded-lg w-full md:w-auto">
            <Button 
              variant={activeTab === 'pending' ? 'default' : 'ghost'} 
              size="sm"
              onClick={() => setActiveTab('pending')}
              className="flex-1 md:flex-none"
            >
              Pending ({requests.filter(r => r.status === 'pending').length})
            </Button>
            <Button 
              variant={activeTab === 'all' ? 'default' : 'ghost'} 
              size="sm"
              onClick={() => setActiveTab('all')}
              className="flex-1 md:flex-none"
            >
              All Students
            </Button>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search student or subject..." 
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Requests List */}
        <div className="grid gap-4">
          {filteredRequests.length > 0 ? (
            filteredRequests.map(req => (
              <Card key={req.id} className="group hover:border-accent transition-colors">
                <div className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-lg">
                      {req.studentName.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{req.studentName}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">{req.subjectName}</span>
                        <span>•</span>
                        <span>Updated {new Date(req.updatedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <StatusBadge status={req.status} />
                    
                    <Dialog open={!!selectedRequest && selectedRequest.id === req.id} onOpenChange={(open) => !open && setSelectedRequest(null)}>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" className="gap-2" onClick={() => setSelectedRequest(req)}>
                          <Eye className="w-4 h-4" />
                          Review
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-lg">
                        <DialogHeader>
                          <DialogTitle>Review Clearance Request</DialogTitle>
                          <DialogDescription>
                            Student: {req.studentName} • {req.subjectName}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-6 py-4">
                          <div className="space-y-2">
                            <Label>Submitted Proof</Label>
                            <div className="bg-muted rounded-xl p-4 flex items-center justify-between border">
                              <div className="flex items-center gap-3">
                                <div className="p-2 bg-background rounded-lg">
                                  <FileText className="w-6 h-6 text-primary" />
                                </div>
                                <span className="font-medium text-sm">{req.proofName || 'Document.pdf'}</span>
                              </div>
                              <Button variant="ghost" size="sm">View File</Button>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="remarks">Instructor Remarks (Optional)</Label>
                            <Textarea 
                              id="remarks" 
                              placeholder="e.g., Missing project source code, etc."
                              value={remark}
                              onChange={(e) => setRemark(e.target.value)}
                            />
                          </div>
                        </div>
                        <DialogFooter className="flex sm:justify-between gap-2">
                          <Button 
                            variant="destructive" 
                            className="flex-1 gap-2"
                            onClick={() => handleDecision('denied')}
                          >
                            <XCircle className="w-4 h-4" />
                            Deny
                          </Button>
                          <Button 
                            className="flex-1 bg-emerald-600 hover:bg-emerald-700 gap-2"
                            onClick={() => handleDecision('approved')}
                          >
                            <CheckCircle className="w-4 h-4" />
                            Approve
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <div className="text-center py-20 bg-muted/50 rounded-2xl border-2 border-dashed">
              <div className="bg-background w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Filter className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold">No requests found</h3>
              <p className="text-muted-foreground">All caught up! No pending requests for your current filters.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
