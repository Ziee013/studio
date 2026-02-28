import { Badge } from '@/components/ui/badge';
import { ClearanceStatus } from '@/lib/types';
import { CheckCircle2, Clock, XCircle, AlertCircle } from 'lucide-react';

export function StatusBadge({ status }: { status: ClearanceStatus }) {
  switch (status) {
    case 'approved':
      return (
        <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-emerald-200 flex items-center gap-1.5 px-3 py-1">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Cleared</span>
        </Badge>
      );
    case 'pending':
      return (
        <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 border-amber-200 flex items-center gap-1.5 px-3 py-1">
          <Clock className="w-3.5 h-3.5" />
          <span>Pending</span>
        </Badge>
      );
    case 'denied':
      return (
        <Badge className="bg-rose-100 text-rose-700 hover:bg-rose-100 border-rose-200 flex items-center gap-1.5 px-3 py-1">
          <XCircle className="w-3.5 h-3.5" />
          <span>Denied</span>
        </Badge>
      );
    default:
      return (
        <Badge variant="outline" className="text-muted-foreground border-dashed flex items-center gap-1.5 px-3 py-1">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>Not Started</span>
        </Badge>
      );
  }
}