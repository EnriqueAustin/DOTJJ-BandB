import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Send, Loader2, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function BookingForm() {
  const [form, setForm] = useState({
    guest_name: "",
    email: "",
    phone: "",
    check_in: "",
    check_out: "",
    guests: 2,
    room_preference: "no_preference",

    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    // TODO: Wire up to a real backend (e.g. email API, Supabase, etc.)
    console.log("Booking inquiry submitted:", form);
    // Simulate a short delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-16"
      >
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-primary" />
        </div>
        <h3 className="font-heading text-2xl text-foreground mb-3">Thank You!</h3>
        <p className="text-muted-foreground font-body max-w-md mx-auto">
          We've received your inquiry and will get back to you within 24 hours to confirm your reservation.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Label className="font-body text-sm text-muted-foreground mb-2 block">Full Name *</Label>
          <Input
            required
            value={form.guest_name}
            onChange={(e) => handleChange("guest_name", e.target.value)}
            placeholder="Your full name"
            className="bg-background border-border font-body"
          />
        </div>
        <div>
          <Label className="font-body text-sm text-muted-foreground mb-2 block">Email *</Label>
          <Input
            required
            type="email"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="your@email.com"
            className="bg-background border-border font-body"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Label className="font-body text-sm text-muted-foreground mb-2 block">Phone</Label>
          <Input
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            placeholder="+1 (555) 000-0000"
            className="bg-background border-border font-body"
          />
        </div>
        <div>
          <Label className="font-body text-sm text-muted-foreground mb-2 block">Guests</Label>
          <Select value={String(form.guests)} onValueChange={(v) => handleChange("guests", Number(v))}>
            <SelectTrigger className="bg-background border-border font-body">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 Guest</SelectItem>
              <SelectItem value="2">2 Guests</SelectItem>
              <SelectItem value="3">3 Guests</SelectItem>
              <SelectItem value="4">4 Guests</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Label className="font-body text-sm text-muted-foreground mb-2 block">Check-in *</Label>
          <Input
            required
            type="date"
            value={form.check_in}
            onChange={(e) => handleChange("check_in", e.target.value)}
            className="bg-background border-border font-body"
          />
        </div>
        <div>
          <Label className="font-body text-sm text-muted-foreground mb-2 block">Check-out *</Label>
          <Input
            required
            type="date"
            value={form.check_out}
            onChange={(e) => handleChange("check_out", e.target.value)}
            className="bg-background border-border font-body"
          />
        </div>
      </div>

      <div>
        <Label className="font-body text-sm text-muted-foreground mb-2 block">Room Preference</Label>
        <Select value={form.room_preference} onValueChange={(v) => handleChange("room_preference", v)}>
          <SelectTrigger className="bg-background border-border font-body">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="no_preference">No Preference</SelectItem>
            <SelectItem value="double_room">Double Room — ZAR 1,150 / night</SelectItem>
            <SelectItem value="single_room">Single Room — ZAR 1,035 / night</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label className="font-body text-sm text-muted-foreground mb-2 block">Special Requests</Label>
        <Textarea
          value={form.message}
          onChange={(e) => handleChange("message", e.target.value)}
          placeholder="Dietary requirements, arrival time, celebrations..."
          rows={4}
          className="bg-background border-border font-body resize-none"
        />
      </div>

      <Button
        type="submit"
        disabled={submitting}
        className="w-full bg-primary hover:bg-primary/90 py-6 text-base font-body tracking-wide"
      >
        {submitting ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : (
          <>
            <Send className="w-4 h-4 mr-2" /> Send Inquiry
          </>
        )}
      </Button>
    </form>
  );
}