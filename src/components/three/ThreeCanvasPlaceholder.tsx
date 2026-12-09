import React from 'react';
import { Box } from 'lucide-react';

/**
 * ThreeCanvasPlaceholder
 *
 * Prepared architectural container for future 3D interactive hero sculpture.
 * In Phase 2+, this component will dynamically mount React Three Fiber / Three.js
 * canvas with SSR safety and performance optimizations.
 */
export function ThreeCanvasPlaceholder() {
  return (
    <div
      aria-label="3D Interactive Sculpture Container Placeholder"
      className="relative w-full max-w-lg aspect-square mx-auto rounded-3xl border border-dashed border-blue-200 bg-gradient-to-b from-blue-50/50 via-cyan-50/20 to-white flex flex-col items-center justify-center p-8 text-center"
    >
      <div className="w-16 h-16 rounded-2xl bg-white shadow-md border border-slate-200/80 flex items-center justify-center text-blue-600 mb-4 animate-pulse">
        <Box className="w-8 h-8" />
      </div>
      <p className="text-sm font-semibold text-slate-800 tracking-tight mb-1">
        3D Interactive Canvas Architecture
      </p>
      <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
        Reserved for Phase 2 Three.js / React Three Fiber interactive hero sculpture with lighting & geometry shaders.
      </p>
    </div>
  );
}
