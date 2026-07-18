'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Send, CheckCircle2 } from 'lucide-react';
import { contactSchema, type ContactFormValues } from '@/lib/validations/contactSchema';
import { Input } from '@/components/ui/Input';
import { TextArea } from '@/components/ui/TextArea';
import { Button } from '@/components/ui/Button';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema) });

  async function onSubmit() {
    // Frontend-only per requirements — simulate latency, then show a dummy success state.
    await new Promise((resolve) => setTimeout(resolve, 900));
    setSubmitted(true);
    reset();
  }

  if (submitted) {
    return (
      <div className="border-border bg-surface flex flex-col items-center gap-4 rounded-2xl border p-16 text-center">
        <CheckCircle2 className="text-accent" size={40} strokeWidth={1.5} />
        <h3 className="font-display text-foreground text-2xl font-medium">Message sent.</h3>
        <p className="text-muted max-w-sm text-sm">
          This is a dummy success state, no message was actually sent. We&apos;d normally reply
          within one business day.
        </p>
        <Button variant="secondary" onClick={() => setSubmitted(false)}>
          Send another
        </Button>
      </div>
    );
  }

  return (
    <RevealOnScroll type="fade-up">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <Input label="Full Name" {...register('fullName')} error={errors.fullName?.message} />
          <Input
            label="Email Address"
            type="email"
            {...register('email')}
            error={errors.email?.message}
          />
        </div>
        <Input label="Company" {...register('company')} error={errors.company?.message} />
        <TextArea label="Message" {...register('message')} error={errors.message?.message} />
        <Button type="submit" disabled={isSubmitting} className="w-fit" magnetic={false}>
          {isSubmitting ? 'Sending…' : 'Send message'} <Send size={16} strokeWidth={1.75} />
        </Button>
      </form>
    </RevealOnScroll>
  );
}
