"use client";

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  location: string;
  photo: string;
}

interface TeamStat {
  label: string;
  value: string;
}

interface TeamGridProps {
  title?: string;
  members?: TeamMember[];
  stats?: TeamStat[];
}

export default function TeamGrid({
  title = 'Leadership Team',
  members = [
    { name: 'Marta Fischer', role: 'Regional Operations Director', bio: 'Leads cross-border logistics execution and network optimization.', location: 'Frankfurt, DE', photo: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577325/site-images/team-people/10347164.jpg' },
    { name: 'James Patel', role: 'Head of Customer Success', bio: 'Partners with enterprise clients to improve shipping reliability.', location: 'Chicago, US', photo: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577321/site-images/team-people/1181622.jpg' },
    { name: 'Alina Romero', role: 'Customs Compliance Manager', bio: 'Ensures smooth customs clearance with proactive documentation support.', location: 'Madrid, ES', photo: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577335/site-images/team-people/1181734.jpg' },
    { name: 'Victor Nguyen', role: 'Network Planning Lead', bio: 'Designs routes that balance transit speed with cost and sustainability.', location: 'Singapore, SG', photo: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577327/site-images/team-people/12899112.jpg' },
  ],
  stats = [
    { label: 'Countries Served', value: '220+' },
    { label: 'On-Time Delivery', value: '98.7%' },
    { label: 'Enterprise Clients', value: '5,000+' },
    { label: 'Support Availability', value: '24/7' },
  ],
}: Partial<TeamGridProps>) {
  return (
    <section id="team" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="mb-10 font-sans text-3xl font-bold text-[#333333] md:text-4xl">{title}</h2>

        <div className="mb-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-xl border border-black/10 bg-[#F5F5F5] p-5">
              <p className="text-2xl font-bold text-[#D40511]">{stat.value}</p>
              <p className="mt-1 text-sm text-[#333333]/80">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {members.map((member) => (
            <Card key={member.name} className="overflow-hidden rounded-xl border border-black/10">
              <Image src={member.photo} alt={member.name} width={1200} height={800} unoptimized className="h-56 w-full object-cover" />
              <CardContent className="p-5">
                <h3 className="font-sans text-lg font-semibold text-[#333333]">{member.name}</h3>
                <p className="text-sm font-medium text-[#D40511]">{member.role}</p>
                <p className="mt-3 text-sm text-[#333333]/80">{member.bio}</p>
                <p className="mt-3 text-xs text-[#333333]/70">{member.location}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
