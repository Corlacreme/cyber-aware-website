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
import { RadioGroup, RadioGroupItem } from "@/src/components/ui/radio-group";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, } from "@/src/components/ui/form";
import { CheckCircle, Loader2, Award, GraduationCap } from "lucide-react";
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

type TrainingFormValues = {
  name: string;
  email: string;
  jobTitle?: string;
  phoneCountryCode?: string;
  phoneNumber: string;
  organization?: string;
  trainingType: string;
  courseLevel?: string;
  preferredFormat?: string;
  groupSize?: string;
  experience?: string;
  certificationGoals?: string[];
  budget?: string;
  timeline?: string;
  customRequirements?: string;
  consent: boolean;
  submissionDate: string;
};

const trainingResolver = createFormResolver<TrainingFormValues>((values) => {
  const errors: Partial<Record<keyof TrainingFormValues, string>> = {};
  if (!values.name || values.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }
  if (!isValidEmail(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.phoneNumber || values.phoneNumber.trim().length < 1) {
    errors.phoneNumber = "Phone number is required.";
  }
  if (!values.trainingType) {
    errors.trainingType = "Please select a training type.";
  }
  if (values.consent !== true) {
    errors.consent = "You must consent to be contacted.";
  }
  return errors;
});

export default function TrainingRegistration() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<TrainingFormValues>({
    resolver: trainingResolver,
    defaultValues: {
      name: "",
      email: "",
      jobTitle: "",
      phoneCountryCode: "+44",
      phoneNumber: "",
      organization: "",
      trainingType: "",
      courseLevel: "",
      preferredFormat: "",
      groupSize: "",
      experience: "",
      certificationGoals: [],
      budget: "",
      timeline: "",
      customRequirements: "",
      consent: false,
      submissionDate: "",
    },
  });

  const { isSubmitting } = form.formState;

  async function onSubmit(values: TrainingFormValues) {
      const submissionData = {
        ...values,
        submissionDate: new Date().toUTCString(),
      };

    try {
      const response = await fetch("/api/register/training", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submissionData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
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
        <Card className="max-w-2xl mx-auto border-0 bg-gradient-to-br from-green-50 to-emerald-50">
          <CardContent className="text-center py-12">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Training Registration Received!
            </h3>
            <p className="text-gray-600 mb-6">
              Thank you for your interest in our cybersecurity training
              programs. Our training coordinator will contact you within 2
              business days to discuss your requirements and schedule.
            </p>
            <div className="bg-purple-50 p-4 rounded-lg mb-6">
              <p className="text-sm text-purple-700">
                <strong>Next Steps:</strong> We&apos;ll send you a detailed course
                outline and pricing information based on your requirements.
              </p>
            </div>
            <Button
              onClick={() => {
                setIsSubmitted(false);
                form.reset();
              }}
              variant="outline"
              className="border-green-600 text-green-600 hover:bg-green-50 bg-transparent"
            >
              Register for Another Course
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card className="max-w-4xl mx-auto border-0 bg-white shadow-lg">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <GraduationCap className="h-8 w-8 text-purple-700" />
            </div>
            <CardTitle className="text-3xl text-purple-600">
              Cybersecurity Training Registration
            </CardTitle>
            <p className="text-gray-600 mt-2">
              Professional cybersecurity training and consulting services
            </p>
            <div className="flex items-center justify-center space-x-2 mt-4">
              <Award className="h-4 w-4 text-orange-600" />
              <span className="text-sm text-orange-600 font-medium">
                Official Cisco Networking Academy Partner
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
                      render={({ field }) => (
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
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address *</FormLabel>
                          <FormControl>
                            <Input type="email" className="mt-1" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="jobTitle"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Job Title/Role</FormLabel>
                          <FormControl>
                            <Input className="mt-1" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2 mt-4">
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
                          <FormLabel>Phone Number *</FormLabel>
                          <FormControl>
                            <Input type="tel" className="mt-1" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="mt-4">
                    <FormField
                      control={form.control}
                      name="organization"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Organization/Company</FormLabel>
                          <FormControl>
                            <Input className="mt-1" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Training Requirements */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Training Requirements
                  </h3>
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="trainingType"
                      render={({ field }) => (
                        <FormItem className="space-y-3">
                          <fieldset>
                            <legend className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Training Type *</legend>
                            <FormControl>
                              <RadioGroup
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                                className="flex flex-col space-y-1"
                              >
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                    <RadioGroupItem value="cisco-essentials" />
                                  </FormControl>
                                  <FormLabel className="font-normal">
                                    Cisco IT Essentials
                                  </FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                    <RadioGroupItem value="cisco-cybersecurity" />
                                  </FormControl>
                                  <FormLabel className="font-normal">
                                    Cisco Cybersecurity Technician
                                  </FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                    <RadioGroupItem value="soc-skills" />
                                  </FormControl>
                                  <FormLabel className="font-normal">
                                    SOC Skills Training
                                  </FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                    <RadioGroupItem value="sme-workshop" />
                                  </FormControl>
                                  <FormLabel className="font-normal">
                                    SME Cybersecurity Workshop
                                  </FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                    <RadioGroupItem value="council-training" />
                                  </FormControl>
                                  <FormLabel className="font-normal">
                                    Council/Public Sector Training
                                  </FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                    <RadioGroupItem value="custom" />
                                  </FormControl>
                                  <FormLabel className="font-normal">
                                    Custom Training Program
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
                        name="courseLevel"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Course Level</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select level" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="beginner">
                                  Beginner
                                </SelectItem>
                                <SelectItem value="intermediate">
                                  Intermediate
                                </SelectItem>
                                <SelectItem value="advanced">
                                  Advanced
                                </SelectItem>
                                <SelectItem value="mixed">
                                  Mixed levels
                                </SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="preferredFormat"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Preferred Format</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select format" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="in-person">
                                  In-person
                                </SelectItem>
                                <SelectItem value="virtual">
                                  Virtual/Online
                                </SelectItem>
                                <SelectItem value="hybrid">Hybrid</SelectItem>
                                <SelectItem value="self-paced">
                                  Self-paced online
                                </SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="groupSize"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Number of Participants</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select group size" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="1">
                                  Individual training
                                </SelectItem>
                                <SelectItem value="2-5">2-5 people</SelectItem>
                                <SelectItem value="6-15">
                                  6-15 people
                                </SelectItem>
                                <SelectItem value="16-30">
                                  16-30 people
                                </SelectItem>
                                <SelectItem value="30+">30+ people</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="experience"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Current Experience Level</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select experience" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="none">
                                  No cybersecurity experience
                                </SelectItem>
                                <SelectItem value="basic">
                                  Basic IT knowledge
                                </SelectItem>
                                <SelectItem value="some">
                                  Some cybersecurity knowledge
                                </SelectItem>
                                <SelectItem value="experienced">
                                  Experienced IT professional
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

                {/* Certification Goals */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Certification Goals (Optional)
                  </h3>
                  <div className="space-y-2">
                    {[
                      "Cisco IT Essentials Certificate",
                      "Cisco Cybersecurity Technician Certificate",
                      "CompTIA Security+",
                      "CISSP",
                      "CEH (Certified Ethical Hacker)",
                      "CISM",
                      "Internal company certification",
                      "No certification needed",
                    ].map((cert) => (
                      <FormField
                        key={cert}
                        control={form.control}
                        name="certificationGoals"
                        render={({ field }) => (
                          <FormItem
                            key={cert}
                            className="flex flex-row items-start space-x-3 space-y-0"
                          >
                            <FormControl>
                              <Checkbox
                              checked={field.value?.includes(cert) ?? false}
                                onCheckedChange={(checked) => {
                                  return checked
                                  ? field.onChange([...(field.value || []), cert])
                                    : field.onChange(
                                      (field.value || []).filter(
                                          (value) => value !== cert
                                        )
                                      );
                                }}
                              />
                            </FormControl>
                            <FormLabel className="font-normal">
                              {cert}
                            </FormLabel>
                          </FormItem>
                        )}
                      />
                    ))}
                  </div>
                </div>

                {/* Budget and Timeline */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Budget and Timeline
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="budget"
                      render={({ field }) => (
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
                              <SelectItem value="under-500">
                                Under £500
                              </SelectItem>
                              <SelectItem value="500-1000">
                                £500 - £1,000
                              </SelectItem>
                              <SelectItem value="1000-2500">
                                £1,000 - £2,500
                              </SelectItem>
                              <SelectItem value="2500-5000">
                                £2,500 - £5,000
                              </SelectItem>
                              <SelectItem value="over-5000">
                                Over £5,000
                              </SelectItem>
                              <SelectItem value="discuss">
                                Prefer to discuss
                              </SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="timeline"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Preferred Start Date</FormLabel>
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
                              <SelectItem value="asap">
                                As soon as possible
                              </SelectItem>
                              <SelectItem value="1-month">
                                Within 1 month
                              </SelectItem>
                              <SelectItem value="2-3-months">
                                2-3 months
                              </SelectItem>
                              <SelectItem value="3-6-months">
                                3-6 months
                              </SelectItem>
                              <SelectItem value="flexible">Flexible</SelectItem>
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
                  name="customRequirements"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Custom Requirements or Questions</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tell us about any specific training needs, industry requirements, or questions you have..."
                          className="mt-1"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Consent */}
                <FormField
                  control={form.control}
                  name="consent"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>
                          I consent to Cyber Aware Group contacting me about
                          training programs and related cybersecurity services.
                          I understand my data will be handled according to GDPR
                          guidelines. *
                        </FormLabel>
                      </div>
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 text-lg"
                >
                  Register for Training
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      )}
    </>
  );
}
