import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FREELANCE_SERVICES, getServiceBySlug } from '@/data/freelance';
import { ServiceDetailView } from '@/components/freelance/ServiceDetailView';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return FREELANCE_SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return {
    title: `${service.title} — Freelance Studio | Parampreet Singh`,
    description: service.description,
  };
}

export default async function FreelanceServiceDetailPage({
  params,
}: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailView service={service} />;
}
