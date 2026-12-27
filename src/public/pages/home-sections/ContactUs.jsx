import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { HiOutlineCheckCircle, HiOutlineMail } from "react-icons/hi";

export default function ContactUs() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  const inputClass =
    "w-full rounded-xl bg-[#02040a]/90 border border-white/15 hover:border-sky-400/35 focus:border-[#4fd8ff]/75 focus:ring-2 focus:ring-blue-500/25 px-4 py-3.5 text-sm sm:text-base text-white placeholder:text-zinc-500 outline-none transition-all duration-300";

  return (
    <section
      id="contact"
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #02040a 55%, #000000 100%)",
      }}
      className="relative isolate py-20 sm:py-28 overflow-hidden text-white"
    >
      {/* Subtle Right-Side Cosmic Ambient Aura */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/2 -right-24 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-blue-700/20 blur-[150px]" />
        <div className="absolute bottom-0 right-[18%] w-[320px] h-[320px] rounded-full bg-cyan-500/12 blur-[140px]" />
        <div className="absolute top-10 left-[8%] w-[280px] h-[280px] rounded-full bg-[#4fd8ff]/[0.04] blur-[130px]" />
      </div>

      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================= MONUMENTAL FULL-WIDTH HEADING ("GET IN TOUCH") ================= */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-12 sm:mb-16 lg:mb-18"
        >
          <h2 className="font-heading text-5xl sm:text-7xl md:text-8xl lg:text-[112px] xl:text-[130px] font-black uppercase tracking-[-0.04em] leading-[0.94] bg-gradient-to-r from-[#0047c2] via-[#008cff] via-60% to-[#4fd8ff] bg-clip-text text-transparent select-none">
            GET IN TOUCH
          </h2>
        </motion.div>

        {/* ================= 2-COLUMN SPLIT ================= */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Column: Clean Editorial Prompt + Direct Email */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-5 lg:pl-8 xl:pl-14 flex flex-col justify-between gap-8"
          >
            <div>
              <p className="text-base sm:text-lg md:text-xl font-normal text-zinc-200 leading-relaxed max-w-sm">
                Contact us if you have any crypto trading goals, bot automation
                questions, or desk inquiries.
              </p>

              <p className="mt-4 text-xs sm:text-sm text-zinc-500 leading-relaxed max-w-sm">
                Whether you are launching an AI spot/futures strategy or scaling
                an institutional crypto portfolio, our team is ready to connect.
              </p>
            </div>

            <div className="pt-2 space-y-3">
              <a
                href="mailto:support@kryvex.io"
                className="group inline-flex items-center gap-3 text-sm text-zinc-300 hover:text-[#4fd8ff] transition-colors"
              >
                <span className="w-9 h-9 rounded-full bg-slate-950/50 border border-sky-400/30 flex items-center justify-center text-[#4fd8ff] group-hover:border-[#4fd8ff]/70 transition-colors">
                  <HiOutlineMail className="w-4 h-4" />
                </span>
                <span className="font-mono text-xs sm:text-sm tracking-wide">
                  support@kryvex.io
                </span>
              </a>

              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-500">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4fd8ff] animate-pulse" />
                24/7 Desk Support · Fast Response
              </div>
            </div>
          </motion.div>

          {/* Right Column: Rounded Dark Box Form (First Name, Last Name, Email, Phone, Message) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-7 lg:pr-6 xl:pr-12"
          >
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              {/* Row 1: First Name & Last Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <input
                  required
                  type="text"
                  name="firstName"
                  value={form.firstName}
                  onChange={(e) =>
                    setForm({ ...form, firstName: e.target.value })
                  }
                  placeholder="First Name"
                  aria-label="First Name"
                  className={inputClass}
                />
                <input
                  required
                  type="text"
                  name="lastName"
                  value={form.lastName}
                  onChange={(e) =>
                    setForm({ ...form, lastName: e.target.value })
                  }
                  placeholder="Last Name"
                  aria-label="Last Name"
                  className={inputClass}
                />
              </div>

              {/* Row 2: Email Address */}
              <div>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Email Address"
                  aria-label="Email Address"
                  className={inputClass}
                />
              </div>

              {/* Row 3: Phone Number */}
              <div>
                <input
                  required
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Phone Number"
                  aria-label="Phone Number"
                  className={inputClass}
                />
              </div>

              {/* Row 4: Write your message... */}
              <div>
                <textarea
                  required
                  rows={5}
                  name="message"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Write your message..."
                  aria-label="Write your message"
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* Glowing Pill Submit Button ("GET IN TOUCH") */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2.5 px-9 py-3.5 rounded-full bg-gradient-to-r from-[#0047c2] via-[#008cff] to-[#4fd8ff] hover:from-[#008cff] hover:via-[#4fb4ff] hover:to-[#4fd8ff] text-white hover:text-[#02040a] text-xs font-bold uppercase tracking-[0.2em] shadow-[0_0_28px_rgba(0,140,255,0.5)] hover:shadow-[0_0_36px_rgba(79,216,255,0.45)] transition-all duration-300 cursor-pointer"
                >
                  {sent ? (
                    <>
                      <HiOutlineCheckCircle className="w-4 h-4" />
                      Message Sent
                    </>
                  ) : (
                    "Get In Touch"
                  )}
                </motion.button>

                {sent && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-xs font-mono text-[#4fd8ff]"
                  >
                    Thanks! Our team will reply shortly.
                  </motion.span>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
