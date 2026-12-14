'use client';

import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export default function BeforeAfterSlider() {
  const [position, setPosition] = useState(52);
  return <div className="comparison-frame" aria-label="Interactive before and after solar installation comparison"><div className="comparison-image" style={{ backgroundImage: 'url(/images/rooftop.svg)', backgroundSize: 'cover', backgroundPosition: 'center' }} aria-label="Property before solar installation" role="img" /><div className="comparison-image comparison-after" style={{ width: `${position}%`, backgroundImage: 'url(/images/project-residential.svg)', backgroundSize: 'auto 100%', backgroundPosition: 'left center' }} aria-label="Property after solar installation" role="img" /><span className="comparison-label comparison-label--before">Before</span><span className="comparison-label comparison-label--after">After</span><span className="comparison-handle" style={{ left: `${position}%` }}><MoveHorizontal size={18} /></span><input className="comparison-range" type="range" min="5" max="95" value={position} onChange={(e) => setPosition(Number(e.target.value))} aria-label="Adjust before and after comparison" /></div>;
}
