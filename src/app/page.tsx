import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { ShieldCheck, GraduationCap, UserCog } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-background">
      <div className="max-w-4xl w-full space-y-12">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="p-4 bg-primary/10 rounded-2xl">
              <ShieldCheck className="w-16 h-16 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground font-headline">
            ClearPath Connect
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The professional finals clearance system designed for modern academic workflows.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="hover:shadow-xl transition-shadow border-2 hover:border-primary/50 cursor-pointer group">
            <CardHeader className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                <GraduationCap className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold">Student Portal</CardTitle>
                <CardDescription className="text-base">
                  Submit clearance requests, upload documents, and track your approval status in real-time.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <Link href="/student">
                <Button className="w-full text-lg h-12 font-semibold bg-primary hover:bg-primary/90">
                  Access Student Dashboard
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-xl transition-shadow border-2 hover:border-accent/50 cursor-pointer group">
            <CardHeader className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                <UserCog className="w-6 h-6 text-accent" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold">Instructor Portal</CardTitle>
                <CardDescription className="text-base">
                  Review student submissions, provide feedback, and manage class clearances efficiently.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <Link href="/instructor">
                <Button variant="secondary" className="w-full text-lg h-12 font-semibold">
                  Access Instructor Dashboard
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Academic Year 2024-2025 • Finals Period
          </p>
        </div>
      </div>
    </div>
  );
}