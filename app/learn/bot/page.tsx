'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/src/components/ui/button';
import { Badge } from '@/src/components/ui/badge';
import { Card, CardContent } from '@/src/components/ui/card';
import { BrainCircuit, Sparkles, ArrowLeft, ShieldCheck, MessageSquare } from 'lucide-react';

export default function BotPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full text-center py-20"
      >
        <Badge variant="secondary" className="bg-purple-100 text-purple-700 mb-6 px-4 py-1">
          Coming Soon
        </Badge>
        
        <div className="relative inline-block mb-8">
          <div className="absolute -inset-4 bg-purple-400 rounded-full blur-2xl opacity-20 animate-pulse"></div>
          <div className="relative w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center border border-purple-100 mx-auto">
            <BrainCircuit className="w-12 h-12 text-purple-600" />
          </div>
          <Sparkles className="absolute -top-2 -right-2 w-8 h-8 text-pink-500 animate-bounce" />
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Personalized <span className="text-purple-600">Learning Chatbot</span>
        </h1>
        
        <p className="text-xl text-gray-600 mb-10 leading-relaxed">
          We&apos;re building an AI-powered tutor tailored to your cybersecurity journey. 
          Get instant answers, interactive walkthroughs, and personalized security coaching.
        </p>

        <Card className="bg-white/50 backdrop-blur-sm border-purple-100 mb-10 overflow-hidden shadow-sm">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <div className="p-2 bg-purple-100 rounded-lg mb-3">
                  <MessageSquare className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="font-bold text-gray-900">Adaptive Q&A</h3>
                <p className="text-sm text-gray-500 leading-tight">Answers that evolve as you learn.</p>
              </div>
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <div className="p-2 bg-pink-100 rounded-lg mb-3">
                  <ShieldCheck className="w-5 h-5 text-pink-600" />
                </div>
                <h3 className="font-bold text-gray-900">Risk Guidance</h3>
                <p className="text-sm text-gray-500 leading-tight">Real-time advice on detected threats.</p>
              </div>
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <div className="p-2 bg-blue-100 rounded-lg mb-3">
                  <Sparkles className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900">Smart Progress</h3>
                <p className="text-sm text-gray-500 leading-tight">Tracking your mastery over time.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="outline" className="rounded-full px-8 py-6 group" asChild>
            <Link href="/learn">
              <ArrowLeft className="mr-2 w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Learning Hub
            </Link>
          </Button>
          <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-8 py-6 shadow-lg shadow-purple-200" asChild>
            <Link href="/register/ai-shield">
              Get Notified on Launch
            </Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}