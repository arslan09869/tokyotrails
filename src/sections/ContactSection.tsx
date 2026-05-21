import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const isFormInView = useInView(formRef, { once: true, amount: 0.3 });

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    comment: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const inputClasses =
    'w-full bg-transparent border-0 border-b border-[rgba(255,255,255,0.2)] py-3 px-0 font-body text-sm text-[#FAFAFA] placeholder-[#888] outline-none transition-colors duration-300 focus:border-[#D4F87A]';

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-[1]">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/images/contact-bg.jpg)' }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'rgba(10,10,10,0.2)' }}
        />
      </div>

      {/* Frosted-Glass Form Panel */}
      <motion.div
        ref={formRef}
        className="relative z-[2] min-h-screen flex items-center px-6 md:px-10 py-20"
        initial={{ opacity: 0, x: -40 }}
        animate={isFormInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className="glass-form p-10 md:p-12 w-full max-w-[420px]"
          style={{
            background: 'rgba(20,20,20,0.5)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
          }}
        >
          <h2
            className="font-serif text-[#FAFAFA] text-2xl md:text-3xl"
            style={{ fontWeight: 300, lineHeight: 1.4 }}
          >
            Want to join us, but still have questions?
          </h2>
          <p
            className="tracked-caps text-[#888] mt-2"
          >
            Leave a request
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6 mt-8">
            <input
              type="text"
              placeholder="Your name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className={inputClasses}
            />
            <input
              type="tel"
              placeholder="Phone number"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className={inputClasses}
            />
            <textarea
              placeholder="Comment"
              rows={4}
              value={formData.comment}
              onChange={(e) =>
                setFormData({ ...formData, comment: e.target.value })
              }
              className={`${inputClasses} resize-none`}
            />
            <motion.button
              type="submit"
              className="w-full tracked-caps py-4 rounded-full bg-[#FAFAFA] text-[#0A0A0A] mt-4 transition-colors duration-300"
              whileHover={{ backgroundColor: '#D4F87A' }}
              data-cursor="pointer"
            >
              Send
            </motion.button>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
