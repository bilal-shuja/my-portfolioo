"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Send, Mail, Phone, MapPin, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
// import { useToast } from "@/hooks/use-toast"
import { toast } from "@/components/ui/use-toast"

import { Github, Linkedin, Globe  } from "lucide-react";

const socialLinks = [
  { name: "GitHub", url: "https://github.com/bilal-shuja", icon: <Github className="w-5 h-5" /> },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/bilal-shuja-bs56/", icon: <Linkedin className="w-5 h-5" /> },
  { name: "Free Code Camp", url: "https://forum.freecodecamp.org/u/billy.s56/summary", icon: <Globe  className="w-5 h-5" /> },
];

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  // const { toast } = useToast()
  // const { toast } = useToast()

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setIsSubmitting(true);

  const formData = new FormData(e.currentTarget);

  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    }),
  });

  if (response.ok) {
    toast({
      title: "Message sent!",
      description: "Thank you for your message. I'll get back to you soon.",
      variant: "default",

    });
    (e.target as HTMLFormElement).reset();
  } else {
    toast({
      title: "Error",
      description: "Something went wrong. Please try again later.",
      variant: "destructive",
    });
  }

  setIsSubmitting(false);
};


  const formVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <div className="grid lg:grid-cols-2 gap-12 items-start">
      {/* Contact Info */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="space-y-8"
      >
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-4">Let's Connect</h3>
          <p className="text-muted-foreground leading-relaxed">
            I'm always interested in new opportunities and exciting projects. Whether you have a question, want to
            collaborate, or just want to say hello, feel free to reach out!
          </p>
        </div>

        <div className="space-y-6">
          <motion.div
            whileHover={{ x: 10 }}
            className="flex items-center gap-4 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300"
          >
            <div className="p-3 rounded-full bg-blue-500/20">
              <Mail className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <p className="font-medium text-foreground">Email</p>
              <p className="text-muted-foreground">bilalshuja77@gmail.com</p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ x: 10 }}
            className="flex items-center gap-4 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300"
          >
            <div className="p-3 rounded-full bg-green-500/20">
              <Phone className="h-5 w-5 text-green-400" />
            </div>
            <div>
              <p className="font-medium text-foreground">Phone</p>
              <p className="text-muted-foreground">+92 (322) 783-3019</p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ x: 10 }}
            className="flex items-center gap-4 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300"
          >
            <div className="p-3 rounded-full bg-purple-500/20">
              <MapPin className="h-5 w-5 text-purple-400" />
            </div>
            <div>
              <p className="font-medium text-foreground">Location</p>
              <p className="text-muted-foreground">Lahore, Pakistan</p>
            </div>
          </motion.div>
        </div>

        {/* Social Links */}
        <div className="pt-6">
          <p className="text-sm text-muted-foreground mb-4">Follow me on social media</p>
       <div className="flex gap-4">
      {socialLinks.map(({ name, url, icon }) => (
        <motion.a
          key={name}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-foreground hover:bg-white/20 transition-all duration-300"
        >
          {icon}
          {name}
        </motion.a>
      ))}
    </div>
        </div>
      </motion.div>

      {/* Contact Form */}
      <motion.div
        variants={formVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative"
      >
        <div className="relative p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5" />

          <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName" className="text-foreground">
                  First Name
                </Label>
                <Input
                  id="firstName"
                  name="firstName"
                  required
                  className="bg-white/10 backdrop-blur-sm border-white/20 focus:border-blue-400 transition-colors duration-300"
                  placeholder="John"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName" className="text-foreground">
                  Last Name
                </Label>
                <Input
                  id="lastName"
                  name="lastName"
                  required
                  className="bg-white/10 backdrop-blur-sm border-white/20 focus:border-blue-400 transition-colors duration-300"
                  placeholder="Doe"
                />
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-2">
              <Label htmlFor="email" className="text-foreground">
                Email
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                className="bg-white/10 backdrop-blur-sm border-white/20 focus:border-blue-400 transition-colors duration-300"
                placeholder="john@example.com"
              />
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-2">
              <Label htmlFor="subject" className="text-foreground">
                Subject
              </Label>
              <Input
                id="subject"
                name="subject"
                required
                className="bg-white/10 backdrop-blur-sm border-white/20 focus:border-blue-400 transition-colors duration-300"
                placeholder="Let's work together"
              />
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-2">
              <Label htmlFor="message" className="text-foreground">
                Message
              </Label>
              <Textarea
                id="message"
                name="message"
                required
                rows={5}
                className="bg-white/10 backdrop-blur-sm border-white/20 focus:border-blue-400 transition-colors duration-300 resize-none"
                placeholder="Tell me about your project..."
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium py-3 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </motion.div>
          </form>
        </div>
      </motion.div>
    </div>
  )
}
