import { useEffect } from 'react';
import ContactHero from '../components/contact/ContactHero';
import ContactInformation from '../components/contact/ContactInformation';
import ContactForm from '../components/contact/ContactForm';

export default function Contact() {
  useEffect(() => {
    document.title = 'Contact — Lova Mahesh Siriki';
  }, []);

  return (
    <div>
      <ContactHero />
      <section className="relative bg-[#F5F6F8] text-[#0B1020] border-b border-[#0B1020]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <ContactInformation />
            </div>
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
