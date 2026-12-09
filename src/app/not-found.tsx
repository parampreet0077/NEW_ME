import React from 'react';
import { ArrowLeft, Compass, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function NotFound() {
  return (
    <div className="flex-1 flex items-center justify-center py-20 px-4">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-50 border border-blue-200 text-blue-600 mb-2">
          <ShieldAlert className="w-8 h-8" />
        </div>

        <div className="flex justify-center">
          <Badge variant="cyan" size="md">
            404 — Coordinate Not Found
          </Badge>
        </div>

        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Route Out of Scope
        </h1>

        <p className="text-sm text-slate-600 leading-relaxed">
          The requested coordinate does not exist in Param&apos;s World or has not yet been registered in the current architecture map.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button href="/" variant="primary" size="md">
            <ArrowLeft className="w-4 h-4 mr-1.5" />
            <span>Return to Hub</span>
          </Button>
          <Button href="/projects" variant="outline" size="md">
            <Compass className="w-4 h-4 mr-1.5" />
            <span>Explore Projects</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
