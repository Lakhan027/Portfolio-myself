'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Send, Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { ContactSchema, type ContactInput } from '@/lib/validations';
import { cn } from '@/lib/utils';

export function ContactForm() {
  const t = useTranslations('contact');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({ resolver: zodResolver(ContactSchema) });

  const onSubmit = async (data: ContactInput) => {
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
    }
  };

  const inputClass = (hasError: boolean) =>
    cn(
      'w-full px-4 py-3 rounded-xl border text-sm font-normal bg-slate-50 dark:bg-slate-800/50',
      'text-slate-900 dark:text-slate-100 placeholder:text-slate-400',
      'outline-none transition-all duration-200',
      'focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500',
      hasError
        ? 'border-red-400 dark:border-red-500'
        : 'border-slate-200 dark:border-slate-700',
    );

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl p-8 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">{t('form_name')}</label>
          <input {...register('name')} placeholder={t('form_name_placeholder')} className={inputClass(!!errors.name)} />
          {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">{t('form_email')}</label>
          <input {...register('email')} type="email" placeholder={t('form_email_placeholder')} className={inputClass(!!errors.email)} />
          {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">{t('form_subject')}</label>
        <input {...register('subject')} placeholder={t('form_subject_placeholder')} className={inputClass(!!errors.subject)} />
        {errors.subject && <p className="text-xs text-red-500">{errors.subject.message}</p>}
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">{t('form_message')}</label>
        <textarea
          {...register('message')}
          rows={5}
          placeholder={t('form_message_placeholder')}
          className={cn(inputClass(!!errors.message), 'resize-y')}
        />
        {errors.message && <p className="text-xs text-red-500">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold text-sm hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
      >
        {status === 'loading' ? (
          <><Loader2 size={16} className="animate-spin" /> {t('sending')}</>
        ) : (
          <><Send size={16} /> {t('send')}</>
        )}
      </button>

      {status === 'success' && (
        <p role="alert" className="text-sm text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl px-4 py-3 text-center font-medium">
          {t('success')}
        </p>
      )}
      {status === 'error' && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl px-4 py-3 text-center font-medium">
          {t('error')}
        </p>
      )}
    </form>
  );
}
