"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { useForm } from "react-hook-form";
import { createFormResolver, isValidEmail } from "@/src/lib/form-validation";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from "@/src/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, } from "@/src/components/ui/form";
import { CheckCircle, MessageSquare, Loader2 } from "lucide-react";
import { toast } from "sonner";

const feedbackTypes = [
  "General Feedback",
  "Bug Report",
  "Feature Request",
  "Security Concern",
  "Usability Issue",
];

type FeedbackFormValues = {
  name?: string;
  email?: string;
  feedbackType: string;
  message: string;
  currentPage: string;
  submissionDate: string;
};

const feedbackResolver = createFormResolver<FeedbackFormValues>((values) => {
  const errors: Partial<Record<keyof FeedbackFormValues, string>> = {};
  if (values.email && !isValidEmail(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.feedbackType) {
    errors.feedbackType = "Please select a feedback type.";
  }
  if (!values.message || values.message.trim().length < 10) {
    errors.message = "Feedback must be at least 10 characters long.";
  }
  return errors;
});

export default function FeedbackForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const pathname = usePathname();

  const form = useForm<FeedbackFormValues>({
    resolver: feedbackResolver,
    defaultValues: {
      name: "",
      email: "",
      feedbackType: "",
      message: "",
      currentPage: pathname,
      submissionDate: "",
    },
  });

  const { isSubmitting } = form.formState;

  async function onSubmit(values: FeedbackFormValues) {
    const submissionData = {
      ...values,
      submissionDate: new Date().toUTCString(),
      currentPage: pathname,
    };

    try {
      const response = await fetch("/api/register/feedback", {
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
          "Submission failed: " +
            (result.message || "An unknown error occurred.")
        );
      }
    } catch (error) {
      toast.error("An error occurred while submitting your feedback.");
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
                Thank You for Your Feedback!
              </h3>
              <p className="text-gray-600 mb-6">
                We&apos;ve received your submission. Your input is valuable in helping us improve AI Shield Sentinel for everyone.
              </p>
              <Button
                onClick={() => setIsSubmitted(false)}
                variant="outline"
                className="border-green-600 text-green-600 hover:bg-green-50 bg-transparent"
              >
                Submit More Feedback
              </Button>
            </CardContent>
          </Card>
        </div>
      ) : (
        <Card className="max-w-2xl mx-auto border-0 bg-white shadow-lg">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="h-8 w-8 text-purple-700" />
            </div>
            <CardTitle className="text-3xl text-purple-600">
              AI Shield Sentinel Feedback
            </CardTitle>
            <p className="text-gray-600 mt-2">
              Have a suggestion, bug report, or concern? Let us know.
            </p>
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
                        <FormLabel>Name (Optional)</FormLabel>
                        <FormControl>
                          <Input placeholder="Your Name" {...field} />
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
                        <FormLabel>Email (Optional)</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="your.email@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="feedbackType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Type of Feedback *</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a feedback category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {feedbackTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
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
                      <FormLabel>Your Feedback *</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Please provide details about your feedback, concern, or suggestion..."
                          className="min-h-[120px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 text-lg"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Feedback"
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