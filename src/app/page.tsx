import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { ShieldCheck, GraduationCap, UserCog, Landmark } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background">
      <div className="max-w-5xl w-full space-y-12">
        <div className="text-center space-y-6">
          <div className="flex justify-center">
            <div className="p-4 bg-primary/5 rounded-full ring-8 ring-primary/5">
              <Landmark className="w-16 h-16 text-primary" />
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-5xl md:text-6xl font-extrabold text-foreground tracking-tighter">
              ClearPath <span className="text-primary/80">Connect</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
              Academic Clearance & Requirements Management System
            </p>
          </div>
          <div className="w-24 h-1 bg-primary/20 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="relative overflow-hidden group border-2 hover:border-primary/20 transition-all duration-300">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
              <GraduationCap className="w-32 h-32" />
            </div>
            <CardHeader className="space-y-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold">Student Portal</CardTitle>
                <CardDescription className="text-base">
                  Official dashboard for final clearance tracking, document submission, and certification.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <Link href="/student">
                <Button className="w-full text-lg h-12 font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">
                  Access Student Dashboard
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden group border-2 hover:border-primary/20 transition-all duration-300">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
              <UserCog className="w-32 h-32" />
            </div>
            <CardHeader className="space-y-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <UserCog className="w-6 h-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold">Faculty Portal</CardTitle>
                <CardDescription className="text-base">
                  Instructor console for evaluating submissions, managing class clearances, and reporting.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <Link href="/instructor">
                <Button variant="outline" className="w-full text-lg h-12 font-bold border-2 border-primary/20 hover:bg-primary/5">
                  Access Faculty Dashboard
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col items-center gap-2 text-center">
          <p className="text-sm font-bold text-primary/40 uppercase tracking-widest">
            University Registrar Office
          </p>
          <p className="text-xs text-muted-foreground">
            Academic Year 2024-2025 • Second Semester
          </p>
        </div>
      </div>
    </div>
  );
}