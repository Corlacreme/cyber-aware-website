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
import { CheckCircle, Loader2, Users } from "lucide-react";
import { toast } from "sonner";
import { registerForProgram } from "@/src/lib/program-registration-action";

// Data for the country code selector
const countryCodes = {
  "+44": "UK (+44)",
  "+1": "USA (+1)",
  "+91": "India (+91)",
  "+61": "Australia (+61)",
  "+49": "Germany (+49)",
  "+33": "France (+33)",
};

type ProgramFormValues = {
  name: string;
  email: string;
  age?: string;
  phoneCountryCode?: string;
  phoneNumber: string;
  organization?: string;
  programType: string;
  groupSize?: string;
  experience?: string;
  accessibility?: string;
  preferredDate?: string;
  specificNeeds?: string;
  consent: boolean;
  submissionDate: string;
};

const programResolver = createFormResolver<ProgramFormValues>((values) => {
  const errors: Partial<Record<keyof ProgramFormValues, string>> = {};
  if (!values.name || values.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }
  if (!isValidEmail(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.phoneNumber || values.phoneNumber.trim().length < 1) {
    errors.phoneNumber = "Phone number is required.";
  }
  if (!values.programType) {
    errors.programType = "Please select a program type.";
  }
  if (values.consent !== true) {
    errors.consent = "You must consent to be contacted.";
  }
  return errors;
});

export default function ProgramRegistration() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<ProgramFormValues>({
    resolver: programResolver,
    defaultValues: {
      name: "",
      email: "",
      age: "",
      phoneCountryCode: "+44",
      phoneNumber: "",
      organization: "",
      programType: "",
      groupSize: "",
      experience: "",
      accessibility: "",
      preferredDate: "",
      specificNeeds: "",
      consent: false,
      submissionDate: "",
    },
  });

  const { isSubmitting } = form.formState;

  async function onSubmit(values: ProgramFormValues) {
    const submissionData = {
      ...values,
      submissionDate: new Date().toUTCString(),
    };
    try {
      const result = await registerForProgram(submissionData) as any;

      if (result && result.success) {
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
              Registration Successful!
            </h3>
            <p className="text-gray-600 mb-6">
              Thank you for registering for our cybercrime awareness program.
              We&apos;ll contact you within 48 hours to confirm your spot and provide
              program details.
            </p>
            <Button
              onClick={() => {
                setIsSubmitted(false);
                form.reset();
              }}
              variant="outline"
              className="border-green-600 text-green-600 hover:bg-green-50 bg-transparent"
            >
              Register Another Person
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card className="max-w-4xl mx-auto border-0 bg-white shadow-lg">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-purple-700" />
            </div>
            <CardTitle className="text-3xl text-purple-600">
              Community Program Registration
            </CardTitle>
            <p className="text-gray-600 mt-2">
              Join our cybercrime awareness programs designed for vulnerable
              groups and communities
            </p>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                {/* Personal Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Personal Information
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
                      name="age"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Age Group</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select age group" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="under-18">Under 18</SelectItem>
                              <SelectItem value="18-25">18-25</SelectItem>
                              <SelectItem value="26-40">26-40</SelectItem>
                              <SelectItem value="41-60">41-60</SelectItem>
                              <SelectItem value="over-60">Over 60</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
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
                </div>

                {/* Program Details */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Program Details
                  </h3>
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="programType"
                      render={({ field }) => (
                        <FormItem className="space-y-3">
                          <fieldset>
                            <legend className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Program Type *</legend>
                            <FormControl>
                              <RadioGroup
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                                className="flex flex-col space-y-1"
                              >
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                    <RadioGroupItem value="community-awareness" />
                                  </FormControl>
                                  <FormLabel className="font-normal">
                                    Community Awareness Workshop
                                  </FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                    <RadioGroupItem value="parent-teen" />
                                  </FormControl>
                                  <FormLabel className="font-normal">
                                    Parent & Teen Safety Program
                                  </FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                    <RadioGroupItem value="vulnerable-groups" />
                                  </FormControl>
                                  <FormLabel className="font-normal">
                                    Vulnerable Groups Session
                                  </FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                    <RadioGroupItem value="escape-room" />
                                  </FormControl>
                                  <FormLabel className="font-normal">
                                    Cyber Escape Room Experience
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
                        name="groupSize"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Group Size</FormLabel>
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
                                <SelectItem value="individual">
                                  Individual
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
                            <FormLabel>Cybersecurity Experience</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select experience level" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="none">
                                  No experience
                                </SelectItem>
                                <SelectItem value="basic">
                                  Basic knowledge
                                </SelectItem>
                                <SelectItem value="intermediate">
                                  Some experience
                                </SelectItem>
                                <SelectItem value="advanced">
                                  Advanced user
                                </SelectItem>
                              </SelectContent>
                            </Select>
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
                          <FormLabel>Organization/Community Group</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g., Manchester Community Center, Local School"
                              className="mt-1"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Accessibility & Preferences */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Accessibility & Preferences
                  </h3>
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="accessibility"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Accessibility Requirements</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Please describe any accessibility needs or accommodations required"
                              className="mt-1"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="preferredDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Preferred Date/Time</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g., Weekends, Evenings, Specific dates"
                              className="mt-1"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="specificNeeds"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Specific Learning Needs</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Any specific cybersecurity topics you'd like to focus on?"
                              className="mt-1"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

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
                          this program and future cybersecurity initiatives. I
                          understand that my data will be handled according to
                          GDPR guidelines. *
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
                  Register for Program
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      )}
    </>
  );
}
