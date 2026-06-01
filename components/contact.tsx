"use client";

import { ButtonLink } from "@/components/ui/button";
import { CalButton } from "@/components/ui/cal-button";
import { ContactForm } from "@/components/contact-form";
import { config } from "@/lib/config";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MailFilledIcon, CalendarIcon, ArrowRightIcon } from "@/components/ui/animated-icons";

interface ContactProps {
  disableForm: boolean;
}

const checklist = [
  "Show where inquiries or admin tasks get dropped",
  "Pick one workflow worth fixing",
  "Leave with a fixed-scope recommendation"
];

export function Contact({ disableForm }: ContactProps) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <div ref={sectionRef} className="py-32 bg-background relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid gap-16 lg:grid-cols-12">
          {/* Left column */}
          <div className="lg:col-span-5">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="font-mono text-xs uppercase tracking-widest text-amber mb-6 block"
            >
              Free Teardown
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-headline text-cream mb-6"
            >
              Want to find the leak?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-muted-foreground leading-relaxed mb-10"
            >
              Send the workflow that is wasting time or losing follow-up. If it is not worth
              automating, I&apos;ll say so plainly in the response.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <CalButton className="group flex items-center justify-center gap-2 bg-amber text-amber-foreground hover:bg-amber-muted text-sm h-14 px-8 rounded-md border-0 transition-colors">
                <CalendarIcon size={16} color="hsl(0 0% 100%)" className="mr-2" />
                Book Workflow Teardown
                <ArrowRightIcon size={16} color="hsl(0 0% 100%)" className="ml-2" />
              </CalButton>
              <ButtonLink
                variant="outline"
                href={`mailto:${config.contactEmail}`}
                size="lg"
                className="text-sm h-14 px-8 rounded-md border-border text-foreground hover:text-amber hover:border-amber/40"
              >
                <MailFilledIcon size={16} className="mr-2 text-current" />
                Email
              </ButtonLink>
            </motion.div>

            {/* Checklist */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="p-6 bg-surface border border-border rounded-lg"
            >
              <h3 className="font-mono text-xs uppercase tracking-widest text-amber mb-6">
                What the teardown covers
              </h3>
              <ul className="space-y-4">
                {checklist.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="h-6 w-6 bg-amber/10 rounded-md flex items-center justify-center shrink-0 text-amber font-mono text-xs">
                      {i + 1}
                    </div>
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Right column - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-6 lg:col-start-7"
          >
            <div className="bg-surface border border-border rounded-lg p-8 shadow-sm">
              <div className="mb-8">
                <h3 className="font-serif text-2xl text-cream mb-2">Request a Workflow Teardown</h3>
                <p className="text-sm text-muted-foreground">
                  Share the business, the workflow, and what currently gets missed.
                </p>
              </div>

              <ContactForm
                disabled={disableForm}
                disabledReason={
                  disableForm
                    ? "Email not configured. Set RESEND_API_KEY, CONTACT_TO_EMAIL, and SITE_URL."
                    : undefined
                }
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
