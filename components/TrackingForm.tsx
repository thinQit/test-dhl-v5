'use client';

import { useMemo, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { SearchCheck } from 'lucide-react';

interface ScanEvent {
  time: string;
  location: string;
  status: string;
}

interface TrackingFormProps {
  title?: string;
  placeholder?: string;
  defaultTrackingInput?: string;
}

export default function TrackingForm({
  title = 'Track Your Shipment',
  placeholder = 'Enter tracking numbers (comma-separated)',
  defaultTrackingInput = '',
}: Partial<TrackingFormProps>) {
  const [value, setValue] = useState(defaultTrackingInput);
  const [submitted, setSubmitted] = useState(false);

  const numbers = useMemo(
    () => value.split(',').map((n) => n.trim()).filter(Boolean),
    [value]
  );

  const events: ScanEvent[] = [
    { time: '08:20', location: 'Leipzig Hub, DE', status: 'Shipment processed at facility' },
    { time: '11:05', location: 'Brussels, BE', status: 'Departed gateway' },
    { time: '14:40', location: 'New York, US', status: 'Arrived at destination gateway' },
    { time: '17:15', location: 'Local Service Area', status: 'With courier for delivery' },
  ];

  return (
    <section id="tracking" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <h2 className="mb-6 text-center font-sans text-3xl font-bold text-[#333333] md:text-4xl">{title}</h2>
        <Card className="rounded-xl border border-black/10">
          <CardContent className="p-6">
            <div className="flex flex-col gap-3 md:flex-row">
              <Input value={value} onChange={(e) => setValue(e.target.value)} placeholder={placeholder} />
              <Button onClick={() => setSubmitted(true)} className="bg-[#D40511] text-white hover:bg-[#b4030e]">
                <SearchCheck className="mr-2 h-4 w-4" />
                Track
              </Button>
            </div>

            {submitted && numbers.length > 0 && (
              <div className="mt-8">
                <p className="mb-4 text-sm text-[#333333]/80">
                  Showing latest updates for: <span className="font-medium">{numbers.join(', ')}</span>
                </p>
                <ol className="space-y-4">
                  {events.map((event) => (
                    <li key={event.time + event.location} className="flex gap-4">
                      <div className="mt-1 h-3 w-3 rounded-full bg-[#D40511]" />
                      <div>
                        <p className="text-sm font-semibold text-[#333333]">{event.status}</p>
                        <p className="text-xs text-[#333333]/70">
                          {event.time} · {event.location}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
