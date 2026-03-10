'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { submitContact } from '@/services/contact.service';
import { getErrorMessage } from '@/services/api';
import { contactFormSchema, type ContactFormValues } from '@/lib/validations/contact';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function ContactForm() {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setError(null);
    try {
      await submitContact(data);
      setSuccess(true);
      reset();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  if (success) {
    return (
      <div className="rounded-2xl border-2 border-primary/30 bg-primary/10 p-8 sm:p-10 text-center">
        <p className="font-semibold text-primary text-lg">Thank you! We have received your message.</p>
        <Button variant="outline" className="mt-6 rounded-xl" onClick={() => setSuccess(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 rounded-2xl border border-border/80 bg-card p-6 sm:p-8 shadow-card"
    >
      {error && (
        <p className="text-sm text-destructive font-medium rounded-lg bg-destructive/10 px-4 py-2">
          {error}
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-name" className="text-foreground">Name</Label>
          <Input
            id="contact-name"
            {...register('name')}
            placeholder="Your name"
            className="rounded-xl"
          />
          {errors.name && (
            <p className="text-sm text-destructive">{errors.name.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact-email" className="text-foreground">Email</Label>
          <Input
            id="contact-email"
            type="email"
            {...register('email')}
            placeholder="you@example.com"
            className="rounded-xl"
          />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="contact-subject" className="text-foreground">Subject</Label>
        <Input
          id="contact-subject"
          {...register('subject')}
          placeholder="Subject"
          className="rounded-xl"
        />
        {errors.subject && (
          <p className="text-sm text-destructive">{errors.subject.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="contact-message" className="text-foreground">Message</Label>
        <textarea
          id="contact-message"
          {...register('message')}
          rows={4}
          className="flex w-full rounded-xl border border-input bg-background px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-colors"
          placeholder="Your message..."
        />
        {errors.message && (
          <p className="text-sm text-destructive">{errors.message.message}</p>
        )}
      </div>
      <Button type="submit" className="w-full rounded-xl" size="lg" disabled={isSubmitting}>
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  );
}
