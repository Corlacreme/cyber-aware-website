"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, } from "@/src/components/ui/dialog";
import { Button } from "@/src/components/ui/button";
import Link from "next/link";
import { Shield, ArrowRight } from "lucide-react";

interface DemoModalProps {
  interval?: number; // Interval in milliseconds to show the modal
}

export function DemoModal({ interval = 30000 }: DemoModalProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    // Function to start the timer
    const startTimer = () => {
      timer = setTimeout(() => {
        setIsOpen(true);
      }, interval);
    };

    startTimer(); // Start the timer when the component mounts

    return () => clearTimeout(timer); // Cleanup on unmount
  }, [isOpen, interval]); // Rerun effect when isOpen changes

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <Shield className="h-5 w-5 mr-2 text-purple-600" />
            AI Shield Beta Access
          </DialogTitle>
          <DialogDescription>
            You&apos;re currently viewing a demo version. For full access to real-time data and personalized security features, please sign up for our beta program.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Link href="/register/ai-shield" className="w-full">
            <Button className="w-full bg-purple-600 hover:bg-purple-700">
              Sign Up for Beta Access
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}