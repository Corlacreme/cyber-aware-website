"use client";

import { Button } from "@/src/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
} from "@/src/components/ui/dialog";
import FeedbackForm from "@/src/components/forms/feedback-form";
import { MessageSquare } from "lucide-react";

export function FeedbackButton() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="default"
          className="fixed bottom-6 right-6 h-14 px-6 rounded-full bg-purple-600 text-white shadow-lg hover:bg-purple-700 focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 flex items-center gap-2"
          aria-label="Provide feedback"
        >
          <MessageSquare className="h-6 w-6" />
          <span className="font-medium">Provide feedback</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px] p-0 bg-transparent border-none shadow-none">
        <DialogTitle className="sr-only">AI Shield Feedback Form</DialogTitle>
        <FeedbackForm />
      </DialogContent>
    </Dialog>
  );
}