"use client";

import { useState } from "react";
import { WHATSAPP_NUMBER } from "@/lib/products";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    type: "A custom order",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let text = `Hello Heart Creations! My name is ${form.name}`;
    if (form.phone) text += ` (${form.phone})`;
    text += `.\nI'm interested in: ${form.type}\n\n${form.message}\n\nThank you!`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  return (
    <>
      {/* Page header */}
      <section className="pt-28 md:pt-36 pb-10">
        <div className="container-x">
          <p className="text-xs font-medium text-clay tracking-widest uppercase mb-3">
            Say hello
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink mb-4">
            Let's make something beautiful
          </h1>
          <p className="text-ink-soft text-lg max-w-xl leading-relaxed">
            Custom orders, delivery questions, or just want to chat about an
            idea? She'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact grid */}
      <section className="pb-16 md:pb-24">
        <div className="container-x grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left: contact info */}
          <div>
            <p className="text-xs font-medium text-clay tracking-widest uppercase mb-3">
              Reach out
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink mb-6">
              The fastest way? WhatsApp.
            </h2>

            <div className="space-y-0">
              {[
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.519 5.255l-.999 3.648 3.969-1.002z"/></svg>
                  ),
                  title: "WhatsApp",
                  value: "073 760 3715",
                  href: "https://wa.me/27737603715",
                },
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  ),
                  title: "Email",
                  value: "rousellemarie@gmail.com",
                  href: "mailto:rousellemarie@gmail.com",
                },
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07c0 6 4.39 10.97 10.13 11.76v-8.31H7.08v-3.45h3.05V9.42c0-3.04 1.79-4.72 4.53-4.72 1.31 0 2.69.24 2.69.24v2.97H15.83c-1.49 0-1.96.93-1.96 1.89v2.27h3.33l-.53 3.45h-2.8v8.31C19.61 23.04 24 18.07 24 12.07z"/></svg>
                  ),
                  title: "Facebook",
                  value: "Heart Creations — follow for new creations",
                  href: "https://www.facebook.com/profile.php?id=100070283348405",
                },
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 3h18v18H3z"/><path d="M3 9h18M9 21V9"/></svg>
                  ),
                  title: "Delivery",
                  value: "Courier nationwide in South Africa · Local collection available",
                },
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7v10c0 5 10 5 10 5s10 0 10-5V7L12 2z"/></svg>
                  ),
                  title: "Custom Orders",
                  value: "Your verse, your colours, your design. Made to order in 3–7 days.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`flex gap-4 py-5 ${
                    i < 4 ? "border-b border-line" : ""
                  }`}
                >
                  <div className="w-11 h-11 rounded-lg bg-linen border border-line grid place-items-center text-clay shrink-0">
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-sm font-semibold text-ink mb-0.5">
                      {item.title}
                    </h3>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="text-sm text-ink-soft hover:text-clay transition-colors break-words"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm text-ink-soft">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="bg-cream border border-line rounded-xl p-6 md:p-8">
            <h3 className="font-display text-xl font-semibold text-ink mb-1">
              Send a message
            </h3>
            <p className="text-sm text-ink-mute mb-6">
              She replies personally — usually same day.
            </p>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="cf-name"
                    className="block text-xs font-medium text-ink-soft mb-1.5 tracking-wide"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="cf-name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Jane"
                    className="w-full px-4 py-3 rounded-lg bg-linen border border-line text-ink placeholder:text-ink-mute focus:outline-none focus:border-clay focus:ring-2 focus:ring-clay/10 transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cf-phone"
                    className="block text-xs font-medium text-ink-soft mb-1.5 tracking-wide"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    id="cf-phone"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="082 000 0000"
                    className="w-full px-4 py-3 rounded-lg bg-linen border border-line text-ink placeholder:text-ink-mute focus:outline-none focus:border-clay focus:ring-2 focus:ring-clay/10 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="cf-type"
                  className="block text-xs font-medium text-ink-soft mb-1.5 tracking-wide"
                >
                  I'm interested in
                </label>
                <select
                  id="cf-type"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-linen border border-line text-ink focus:outline-none focus:border-clay focus:ring-2 focus:ring-clay/10 transition-colors"
                >
                  <option>A custom order</option>
                  <option>A cross</option>
                  <option>Clothing / t-shirts</option>
                  <option>Hand-painted shoes</option>
                  <option>A gift hamper</option>
                  <option>Something else</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="cf-msg"
                  className="block text-xs font-medium text-ink-soft mb-1.5 tracking-wide"
                >
                  Your Message
                </label>
                <textarea
                  id="cf-msg"
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell her your idea — a verse, a name, colours, sizes..."
                  className="w-full px-4 py-3 rounded-lg bg-linen border border-line text-ink placeholder:text-ink-mute focus:outline-none focus:border-clay focus:ring-2 focus:ring-clay/10 transition-colors min-h-[130px] resize-y"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-lg bg-[#25D366] text-white font-medium text-sm flex items-center justify-center gap-2 hover:bg-[#1eb558] transition-colors"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.519 5.255l-.999 3.648 3.969-1.002z"/></svg>
                Send via WhatsApp
              </button>
              <p className="text-xs text-ink-mute text-center leading-relaxed">
                Opens WhatsApp with your message pre-filled — nothing is sent
                until you tap send.
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
