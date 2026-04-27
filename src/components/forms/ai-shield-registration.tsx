"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from "@/src/components/ui/select";
import { Checkbox } from "@/src/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/src/components/ui/radio-group";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, } from "@/src/components/ui/form";
import { CheckCircle, Brain, Shield, Loader2 } from "lucide-react";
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

const primaryConcernsList = [
  "Phishing attacks",
  "Malware/Ransomware",
  "Data breaches",
  "Identity theft",
  "Financial fraud",
  "Social engineering",
  "Password security",
  "Mobile device security",
  "Email security",
  "Web browsing safety",
];

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phoneCountryCode: z.string().optional().or(z.literal("")),
  phoneNumber: z.string().optional().or(z.literal("")),
  organization: z.string().optional().or(z.literal("")),
  organizationType: z.string({
    required_error: "Please select an organization type.",
  }),
  userType: z.string().optional().or(z.literal("")),
  currentSecurity: z.string().optional().or(z.literal("")),
  primaryConcerns: z.array(z.string()).default([]),
  techComfort: z.string().optional().or(z.literal("")),
  teamSize: z.string().optional().or(z.literal("")),
  budget: z.string().optional().or(z.literal("")),
  timeline: z.string().optional().or(z.literal("")),
  specificRequirements: z.string().optional().or(z.literal("")),
  betaConsent: z.boolean().refine((val) => val === true, {
    message: "You must agree to the beta program terms.",
  }),
  dataConsent: z.boolean().refine((val) => val === true, {
    message: "You must consent to data processing.",
  }),
  submissionDate: z.string(),
});

export default function AIShieldRegistration() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phoneCountryCode: "+44",
      phoneNumber: "",
      organization: "",
      organizationType: "",
      userType: "",
      currentSecurity: "",
      primaryConcerns: [],
      techComfort: "",
      teamSize: "",
      budget: "",
      timeline: "",
      specificRequirements: "",
      betaConsent: false,
      dataConsent: false,
      submissionDate: "",
    },
  });

  const { isSubmitting } = form.formState;

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const submissionData = {
      ...values,
      submissionDate: new Date().toUTCString(),
    };

    try {
      const response = await fetch("/api/register/ai-shield", {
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
          "Registration failed: " +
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
                Welcome to AI Shield Sentinel Beta!
              </h3>
              <p className="text-gray-600 mb-6">
                Your registration has been received. Our team will review your
                application and contact you within 3-5 business days with next
                steps and beta access details.
              </p>
              <div className="bg-purple-50 p-4 rounded-lg mb-6">
                <p className="text-sm text-purple-700">
                  <strong>What&apos;s Next:</strong> You&apos;ll receive an email with your
                  beta access credentials and a personalized onboarding session.
                </p>
              </div>
              <Button
                onClick={() => setIsSubmitted(false)}
                variant="outline"
                className="border-green-600 text-green-600 hover:bg-green-50 bg-transparent"
              >
                Register Another Organization
              </Button>
            </CardContent>
          </Card>
        </div>
      ) : (
        <Card className="max-w-4xl mx-auto border-0 bg-white shadow-lg">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Brain className="h-8 w-8 text-purple-700" />
            </div>
            <CardTitle className="text-3xl text-purple-600">
              AI Shield Sentinel Beta Registration
            </CardTitle>
            <p className="text-gray-600 mt-2">
              Join our exclusive beta program for AI-powered cybersecurity
              protection
            </p>
            <div className="flex items-center justify-center space-x-2 mt-4">
              <Shield className="h-4 w-4 text-green-600" />
              <span className="text-sm text-green-600 font-medium">
                Microsoft Supported • GDPR Compliant
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                {/* Contact Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Contact Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }: any) => (
                        <FormItem>
                          <FormLabel>Full Name *</FormLabel>
                          <FormControl>
                            <Input className="mt-1" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }: any) => (
                        <FormItem>
                          <FormLabel>Email Address *</FormLabel>
                          <FormControl>
                            <Input type="email" className="mt-1" {...field} />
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
                            <FormLabel>Country</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {Object.entries(countryCodes).map(
                                  ([countryValue, countryLabel]) => (
                                    <SelectItem
                                      key={countryValue}
                                      value={countryValue}
                                    >
                                      {countryLabel}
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
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <Input type="tel" className="mt-1" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="organization"
                      render={({ field }: any) => (
                        <FormItem>
                          <FormLabel>Organization Name</FormLabel>
                          <FormControl>
                            <Input className="mt-1" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Organization Details */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Organization Details
                  </h3>
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="organizationType"
                      render={({ field }: any) => (
                        <FormItem className="space-y-3">
                          <fieldset>
                            <legend className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Organization Type *</legend>
                            <FormControl>
                              <RadioGroup
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                                className="flex flex-col space-y-1"
                              >
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                    <RadioGroupItem value="sme" />
                                  </FormControl>
                                  <FormLabel className="font-normal">
                                    Small/Medium Enterprise (SME)
                                  </FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                    <RadioGroupItem value="startup" />
                                  </FormControl>
                                  <FormLabel className="font-normal">
                                    Startup
                                  </FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                    <RadioGroupItem value="community" />
                                  </FormControl>
                                  <FormLabel className="font-normal">
                                    Community Organization
                                  </FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                    <RadioGroupItem value="council" />
                                  </FormControl>
                                  <FormLabel className="font-normal">
                                    Local Council/Government
                                  </FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                    <RadioGroupItem value="individual" />
                                  </FormControl>
                                  <FormLabel className="font-normal">
                                    Individual/Family
                                  </FormLabel>
                                </FormItem>
                              </RadioGroup>
                            </FormControl>
                          </fieldset>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="teamSize"
                        render={({ field }: any) => (
                          <FormItem>
                            <FormLabel>Team/Organization Size</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select size" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="1-5">1-5 people</SelectItem>
                                <SelectItem value="6-20">
                                  6-20 people
                                </SelectItem>
                                <SelectItem value="21-50">
                                  21-50 people
                                </SelectItem>
                                <SelectItem value="51-100">
                                  51-100 people
                                </SelectItem>
                                <SelectItem value="100+">
                                  100+ people
                                </SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="userType"
                        render={({ field }: any) => (
                          <FormItem>
                            <FormLabel>Primary User Type</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select user type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="vulnerable-individual">
                                  Vulnerable Individual
                                </SelectItem>
                                <SelectItem value="family">Family</SelectItem>
                                <SelectItem value="business-owner">
                                  Business Owner
                                </SelectItem>
                                <SelectItem value="it-manager">
                                  IT Manager
                                </SelectItem>
                                <SelectItem value="community-leader">
                                  Community Leader
                                </SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </div>

                {/* Security Assessment */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Current Security Posture
                  </h3>
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="currentSecurity"
                      render={({ field }: any) => (
                        <FormItem>
                          <FormLabel>Current Cybersecurity Measures</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select current security level" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="none">
                                No formal security measures
                              </SelectItem>
                              <SelectItem value="basic">
                                Basic antivirus/firewall
                              </SelectItem>
                              <SelectItem value="intermediate">
                                Some security tools and policies
                              </SelectItem>
                              <SelectItem value="advanced">
                                Comprehensive security program
                              </SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div>
                      <Label>
                        Primary Security Concerns (Select all that apply)
                      </Label>
                      <div className="mt-2 space-y-2">
                        {primaryConcernsList.map((concern) => (
                          <FormField
                            key={concern}
                            control={form.control}
                            name="primaryConcerns" // This is correct, as it's an array of strings
                            render={({ field }) => (
                              <FormItem
                                key={concern}
                                className="flex flex-row items-start space-x-3 space-y-0"
                              >
                                <FormControl>
                                  <Checkbox
                                    checked={field.value.includes(concern)}
                                    onCheckedChange={(checked) => {
                                      return checked
                                        ? field.onChange([
                                            ...field.value,
                                            concern,
                                          ])
                                        : field.onChange(
                                            field.value.filter(
                                              (value) => value !== concern
                                            )
                                          );
                                    }}
                                  />
                                </FormControl>
                                <FormLabel className="font-normal">
                                  {concern}
                                </FormLabel>
                              </FormItem>
                            )}
                          />
                        ))}
                      </div>
                    </div>

                    <FormField
                      control={form.control}
                      name="techComfort"
                      render={({ field }: any) => (
                        <FormItem>
                          <FormLabel>Technology Comfort Level</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select comfort level" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="beginner">
                                Beginner - Need simple solutions
                              </SelectItem>
                              <SelectItem value="intermediate">
                                Intermediate - Comfortable with most tech
                              </SelectItem>
                              <SelectItem value="advanced">
                                Advanced - Tech-savvy user
                              </SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Implementation Details */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Implementation Preferences
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="timeline"
                      render={({ field }: any) => (
                        <FormItem>
                          <FormLabel>
                            Preferred Implementation Timeline
                          </FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select timeline" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="immediate">
                                Immediate (within 1 month)
                              </SelectItem>
                              <SelectItem value="short">
                                Short-term (1-3 months)
                              </SelectItem>
                              <SelectItem value="medium">
                                Medium-term (3-6 months)
                              </SelectItem>
                              <SelectItem value="long">
                                Long-term (6+ months)
                              </SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="budget"
                      render={({ field }: any) => (
                        <FormItem>
                          <FormLabel>Budget Range (Optional)</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select budget range" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="free">
                                Free/Community rate
                              </SelectItem>
                              <SelectItem value="low">£50-200/month</SelectItem>
                              <SelectItem value="medium">
                                £200-500/month
                              </SelectItem>
                              <SelectItem value="high">£500+/month</SelectItem>
                              <SelectItem value="enterprise">
                                Enterprise pricing
                              </SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <FormField
                  control={form.control}
                  name="specificRequirements" // This is correct
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Specific Requirements or Questions</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tell us about any specific cybersecurity challenges or requirements you have..."
                          className="mt-1"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Consent */}
                <div className="space-y-3">
                  <FormField
                    control={form.control}
                    name="betaConsent" // This is correct
                    render={({ field }: any) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            I understand this is a beta program and agree to
                            provide feedback to help improve AI Shield Sentinel.
                            *
                          </FormLabel>
                        </div>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="dataConsent" // This is correct
                    render={({ field }: any) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            I consent to Cyber Aware Group processing my data
                            for AI Shield Sentinel beta program purposes, in
                            accordance with GDPR guidelines. *
                          </FormLabel>
                        </div>
                      </FormItem>
                    )}
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 text-lg"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Joining Beta...
                    </>
                  ) : (
                    "Join AI Shield Sentinel Beta"
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      )}
    </>
  );
}
