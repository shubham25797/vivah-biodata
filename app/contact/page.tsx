"use client";

import * as React from "react";
import Link from "next/link";
import { Check, Copy, HelpCircle, Mail, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SITE_CONFIG } from "@/lib/config";

export default function ContactPage() {
  const [subject, setSubject] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [copied, setCopied] = React.useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.supportEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleComposeMail = (e: React.FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:${SITE_CONFIG.supportEmail}?subject=${encodeURIComponent(
      subject || "VivahBiodata Feedback / Question"
    )}&body=${encodeURIComponent(message)}`;
    window.location.href = mailto;
  };

  return (
    <div className="py-14 sm:py-20">
      <div className="container max-w-3xl space-y-10">
        <header className="text-center space-y-3">
          <Badge variant="gold">Support &amp; Feedback</Badge>
          <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl">
            Contact Us
          </h1>
          <p className="text-base text-muted-foreground">
            Have a template request, regional language suggestion, or question?
            We&apos;d love to hear from you.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-5">
          <Card className="md:col-span-3">
            <CardHeader>
              <CardTitle>Compose an Email</CardTitle>
              <CardDescription>
                Opens directly in your email app so we never store contact-form
                submissions on a third-party server.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleComposeMail} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="contact-subject">Subject</Label>
                  <Input
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Suggestion for Sindhi / Odia biodata preset"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="contact-message">Your Message</Label>
                  <Textarea
                    id="contact-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us how we can help..."
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Open in Email Client
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-4 md:col-span-2">
            <Card>
              <CardHeader className="space-y-2">
                <CardTitle className="text-lg">Direct Email</CardTitle>
                <CardDescription className="break-all font-medium text-foreground">
                  {SITE_CONFIG.supportEmail}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleCopyEmail}
                  className="w-full"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald" aria-hidden="true" />
                      <span>Copied Email!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Address</span>
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="space-y-2">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <HelpCircle className="h-4 w-4 text-primary" aria-hidden="true" />
                  Quick Answers
                </CardTitle>
                <CardDescription>
                  Looking for help with photo cropping, hiding fields, or
                  printing on A4?
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="secondary" size="sm" className="w-full">
                  <Link href="/faqs">Browse FAQs</Link>
                </Button>
              </CardContent>
            </Card>

            <div className="rounded-xl border border-emerald/30 bg-emerald-soft p-3.5 text-xs text-emerald flex items-start gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Please do not email sensitive personal IDs — we never need your
                biodata file to help with formatting questions.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
