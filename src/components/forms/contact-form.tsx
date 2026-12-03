"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { createFormResolver, isValidEmail } from "@/src/lib/form-validation";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from "@/src/components/ui/select";
import { Checkbox } from "@/src/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, } from "@/src/components/ui/form";
import { Mail, Phone, MapPin, CheckCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";

// Data for the country code selector
const countryCodes = {
  "+44": "UK (+44)",
  "+1": "USA (+1)",
  "+91": "India (+91)",
  "+61": "Australia (+61)",
  "+49": "Germany (+49)",
  "+33": "France (+33)",
};

type ContactFormValues = {
  name: string;
  email: string;
  phoneCountryCode?: string;
  phoneNumber?: string;
  organization?: string;
  inquiryType: string;
  message: string;
  newsletter?: boolean;
  submissionDate: string;
};

const contactResolver = createFormResolver<ContactFormValues>((values) => {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};
  if (!values.name || values.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }
  if (!isValidEmail(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.inquiryType) {
    errors.inquiryType = "Please select an inquiry type.";
  }
  if (!values.message || values.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }
  return errors;
});

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: contactResolver,
    defaultValues: {
      name: "",
      email: "",
      phoneCountryCode: "+44",
      phoneNumber: "",
      organization: "",
      inquiryType: "",
      message: "",
      newsletter: false,
      submissionDate: "",
    },
  });

  const { isSubmitting } = form.formState;

  async function onSubmit(values: ContactFormValues) {
    const submissionData = {
      ...values,
      submissionDate: new Date().toUTCString(),
    };

    try {
      const response = await fetch("/api/register/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submissionData),
      });

      const result = await response.json();

      if (response.ok && (result.result === "success" || result.success === true)) {
        setIsSubmitted(true);
        form.reset();
      } else {
        toast.error(
          "Submission failed: " +
            (result.message || "An unknown error occurred.")
        );
      }
    } catch (error) {
      toast.error("An error occurred while submitting the form.");
    }
  }

  return (
    <>
      {isSubmitted ? (
        <div aria-live="polite">
          <Card className="max-w-2xl mx-auto border-0 bg-gradient-to-br from-green-50 to-emerald-50">
            <CardContent className="text-center py-12">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Thank You!
              </h3>
              <p className="text-gray-600 mb-6">
                We&apos;ve received your message and will get back to you within 24
                hours.
              </p>
              <Button
                onClick={() => {
                  setIsSubmitted(false);
                  form.reset();
                }}
                variant="outline"
                className="border-green-600 text-green-600 hover:bg-green-50 bg-transparent"
              >
                Send Another Message
              </Button>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Get in Touch
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Ready to protect your community? Contact us to learn more about
              our cybersecurity programs and services.
            </p>

            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Email Us</h3>
                  <p className="text-muted-foreground">info@cyberawaregroup.org</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Call Us</h3>
                  <p className="text-muted-foreground">Support line available</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Visit Us</h3>
                  <p className="text-muted-foreground">Manchester, United Kingdom</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="border-0 bg-white shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-purple-700">
                Send us a Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel htmlFor="name">Full Name *</FormLabel>
                          <FormControl>
                            <Input id="name" className="mt-1" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel htmlFor="email">Email Address *</FormLabel>
                          <FormControl>
                            <Input id="email" type="email" className="mt-1" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="organization"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel htmlFor="organization">Organization</FormLabel>
                        <FormControl>
                          <Input id="organization" className="mt-1" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-3 gap-2">
                    <FormField
                      control={form.control}
                      name="phoneCountryCode"
                      render={({ field }) => (
                        <FormItem className="col-span-1">
                          <FormLabel htmlFor="phoneCountryCode">Country</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger id="phoneCountryCode">
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {Object.entries(countryCodes).map(
                                ([value, label]) => (
                                  <SelectItem key={value} value={value}>
                                    {label}
                                  </SelectItem>
                                )
                              )}
                            </SelectContent>
                          </Select>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phoneNumber"
                      render={({ field }) => (
                        <FormItem className="col-span-2">
                          <FormLabel htmlFor="phoneNumber">Phone Number</FormLabel>
                          <FormControl>
                            <Input id="phoneNumber" type="tel" className="mt-1" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="inquiryType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel htmlFor="inquiryType">Inquiry Type *</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger id="inquiryType">
                              <SelectValue placeholder="Select inquiry type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="general">
                              General Inquiry
                            </SelectItem>
                            <SelectItem value="programs">
                              Community Programs
                            </SelectItem>
                            <SelectItem value="ai-shield">
                              AI Shield Sentinel
                            </SelectItem>
                            <SelectItem value="training">
                              Training & Consulting
                            </SelectItem>
                            <SelectItem value="partnerships">
                              Partnerships
                            </SelectItem>
                            <SelectItem value="support">
                              Victim Support
                            </SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel htmlFor="message">Message *</FormLabel>
                        <FormControl>
                          <Textarea
                            id="message"
                            placeholder="Tell us about your cybersecurity needs..."
                            className="mt-1 min-h-[120px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="newsletter"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            id="newsletter"
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel htmlFor="newsletter">
                            Subscribe to our newsletter for cybersecurity
                            updates
                          </FormLabel>
                        </div>
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}
