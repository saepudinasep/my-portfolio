'use client';

import SectionHeader from '@/components/ui/SectionHeader';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { LuMail, LuMapPin, LuPhone, LuSend } from 'react-icons/lu';
import { useLanguage } from '@/components/language/LanguageProvider';

export default function ContactSection() {
  const [loading, setLoading] = useState(false);
  const { t } = useLanguage();
  const contactInfo = [
    {
      icon: LuMail,
      label: t.contact.email,
      value: 'saepudinasep2001@gmail.com',
      href: 'mailto:saepudinasep2001@gmail.com',
    },
    {
      icon: LuPhone,
      label: t.contact.phone,
      value: '0857 2148 5664',
      href: 'https://wa.me/6285721485664',
    },
    {
      icon: LuMapPin,
      label: t.contact.location,
      value: 'Desa Ciuyah, Kec. Waled, Kab. Cirebon, Jawa Barat, Indonesia',
      href: '#',
    },
  ];

  const onSubmit = async (event: React.SubmitEvent) => {
    event.preventDefault();
    setLoading(true);
    const formData = new FormData(event.target);
    formData.append('access_key', 'ff90dec8-e53f-4172-8d35-067db7159821');

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();
    if (data.success) {
      toast.success(t.contact.success);
      event.target.reset();
    } else {
      toast.error(t.contact.error);
    }

    setLoading(false);
  };
  return (
    <section id='contact' className='pt-4 pb-24 relative overflow-hidden'>
      {/* background glow */}
      <div className='absolute top-1/3 right-1/4 -translate-x-1/2 w-80 h-80 rounded-full blur-3xl bg-primary/10' />
      <div className='w-[90%] max-w-6xl mx-auto relative z-0 space-y-16'>
        <SectionHeader
          title={t.contact.title}
          highlight={t.contact.highlight}
          badge={t.contact.badge}
          description={t.contact.description}
        />

        <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
          {/* left -form */}
          <form
            data-aos='fade-right'
            data-aos-delay='100'
            data-aos-anchor-placement='top-center'
            onSubmit={onSubmit}
            className='p-6 rounded-2xl bg-surface border border-border space-y-5'
          >
            <h3 className='text-lg font-semibold text-text'>{t.contact.formTitle}</h3>
            {/* name */}
            <div>
              <label className='text-sm text-gray-400 block mb-1'>{t.contact.nameLabel}</label>
              <input
                name='name'
                type='text'
                required
                placeholder={t.contact.namePlaceholder}
                className='w-full px-4 py-2 rounded-lg bg-background border border-border text-text outline-none focus:border-primary transition'
              />
            </div>
            {/* Email */}
            <div>
              <label className='text-sm text-gray-400 block mb-1'>{t.contact.emailLabel}</label>
              <input
                name='email'
                type='text'
                required
                placeholder={t.contact.emailPlaceholder}
                className='w-full px-4 py-2 rounded-lg bg-background border border-border text-text outline-none focus:border-primary transition'
              />
            </div>
            {/* Message */}
            <div>
              <label className='text-sm text-gray-400 block mb-1'>{t.contact.messageLabel}</label>
              <textarea
                name='message'
                required
                rows={4}
                placeholder={t.contact.messagePlaceholder}
                className='w-full px-4 py-2 rounded-lg bg-background border border-border text-text outline-none focus:border-primary transition resize-none'
              />
            </div>
            <button
              disabled={loading}
              type='submit'
              className='w-full py-3 rounded-full bg-primary text-gray-200 font-medium hover:opacity-90 transition flex items-center justify-center gap-2 cursor-pointer'
            >
              {loading ? (
                <>
                  <span className='w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin'></span>
                  {t.contact.sending}
                </>
              ) : (
                <>
                  {t.contact.send}
                  <LuSend className='w-4 h-4' />
                </>
              )}
            </button>
          </form>
          {/* right - contact info */}
          <div
            className='p-2'
            data-aos='fade-left'
            data-aos-delay='100'
            data-aos-anchor-placement='top-center'
          >
            <h3 className='text-xl font-semibold mb-6'>{t.contact.informationTitle}</h3>
            <div className='space-y-4'>
              {contactInfo.map((item, index) => (
                <a
                  href={item.href}
                  key={index}
                  className='flex items-center gap-4 p-4 rounded-xl hover:bg-surface transition-colors group'
                >
                  <div className='w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors'>
                    <item.icon className='w-5 h-5 text-primary' />
                  </div>
                  <div>
                    <div className='text-gray-400 text-sm'>{item.label}</div>
                    <div className='font-medium'>{item.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
