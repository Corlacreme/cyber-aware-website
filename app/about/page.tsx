"use client";

import CTA from "@/src/components/cta";
import Link from "next/link";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Shield, Users, Brain, Heart, Award, ArrowRight, } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-purple-100 text-purple-700 mb-6">
                Our Story
              </Badge>
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                Building an Eco-System of{" "}
                <span className="text-purple-700">
                  Cyber-Conscious Community
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                From grassroots community talks in Manchester to partnerships
                with global tech leaders, we&apos;ve grown into a trusted leader in
                community-focused cyber resilience. Our platform now leverages advanced AI 
                inference to predict and mitigate individual fraud risks.
              </p>
              <Link href="/contact">
                <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-8 py-3 text-lg">
                  Join Our Mission
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <Image
                src="/images/building-exterior.jpeg"
                alt="Cyber Aware Group headquarters"
                className="w-full h-auto rounded-2xl shadow-2xl"
                width={600}
                height={400}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="border-0 bg-gradient-to-br from-purple-50 to-pink-50 p-8">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-foreground">
                  To raise awareness, educate, and protect communities from
                  cybercrime and fraud using cutting-edge AI innovation, strategic 
                  partnerships, and data-driven, people‑first solutions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 bg-gradient-to-br from-purple-50 to-pink-50 p-8">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">
                  Our Vision
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-foreground">
                  A world where everyone is cyber‑resilient, regardless of age,
                  income, or background.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Innovation Powered by AI</h3>
            <p className="text-gray-600">
              With the launch of <b>AI Shield Sentinel</b>, we have transitioned from simple awareness 
              to proactive defense. Our platform utilizes a <b>Hybrid Deductive Engine</b> that applies 
              Bayesian inference (P(R|E)) and Shannon Entropy calculations to identify high-risk anomalies 
              within your digital footprint. We aggregate data from over 15 billion breach records 
              and 50+ social platforms to reconstruct digital footprints and identify &quot;Credential 
              Cascade&quot; risks before they are exploited. We are proud to be part of the 
              <b> Microsoft for Startups</b> ecosystem, ensuring our infrastructure is as secure 
              as the advice we provide.
            </p>
          </div>
        </div>
      </section>

      {/* Certifications Highlight */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Certified & Accredited
            </h2>
            <p className="text-xl text-gray-600">
              Recognized by industry-leading standards bodies
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-2 border-green-200">
              <CardHeader className="text-center">
                <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <CardTitle className="text-xl text-green-600">
                  Cyber Essentials Certified
                </CardTitle>
                <Badge className="bg-green-100 text-green-600 mt-2">
                  Active
                </Badge>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground mb-4">
                  Certified to UK Government-backed Cyber Essentials standard
                </p>
                <p className="text-sm text-muted-foreground">
                  Certificate Date: 16 May 2025
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-purple-200">
              <CardHeader className="text-center">
                <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle className="text-xl text-primary">
                  Companies House Registered
                </CardTitle>
                <Badge className="bg-purple-100 text-primary mt-2">
                  15818492
                </Badge>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground mb-4">
                  Registered Private Limited Company in England & Wales
                </p>
                <p className="text-sm text-muted-foreground">
                  Incorporation: 3 July 2024
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow border-0 bg-white">
              <CardHeader>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Trust</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Building confidence in digital safety through transparent,
                  reliable solutions
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow border-0 bg-white">
              <CardHeader>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Innovation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Delivering AI‑driven, forward‑thinking solutions for modern
                  cyber challenges
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow border-0 bg-white">
              <CardHeader>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Inclusion</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Supporting vulnerable and underrepresented groups in our
                  digital society
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow border-0 bg-white">
              <CardHeader>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Resilience</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Strengthening communities against cybercrime through education
                  and support
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Members Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600">
              The passionate individuals driving our mission forward
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Kolawole Abolarin", role: "Co-Founder", qualification: "Cyber Security Analyst & Consultant | Member Plexal Cyber Runway '23 | Member Plexal and DiSH Accelerator '24 | Cisco Academy Partner/ Instructor", link: "https://www.linkedin.com/in/kolawole-abolarin/", image: "/images/team/member-kolawole-abolarin.png" },
              // { name: "Moses Ayua", role: "Cofounder", qualification: "Technology Risk and Assurance | AI Assurance | Cybersecurity | Digital Audit | Data Analysis", link:"https://www.linkedin.com/in/mosesayua/", image: "/images/team/member-moses-ayua.png" },
              // { name: "Adesola Jolaoso", role: "Co-Founder/Chief Technical Officer", qualification: "GRC Analyst | IT Risk & Compliance | NIST, ISO 27001 | Risk Mitigation | Security Policies | Audit Readiness", link: "https://www.linkedin.com/in/adesola-jolaoso/", image: "/images/team/member-adesola-jolaoso.png" },
              { name: "Kodjo Boaz Agnigbagno", role: "Application Security Specialist and Penetration Tester", qualification: "Mandela Washington Fellow 2025 | Cyber security Awareness | CyBlack and VTFoundation Alumni", link: "https://www.linkedin.com/in/boazak/", image: "/images/team/member-kodjo-boaz-agnigbagno.png" },
              { name: "Samuel Akerele", role: "Technical Manager", qualification: "Cybersecurity Analyst | SysOps Engineer | Tech Support | GRC | Innovating Education with Technology", link:"https://www.linkedin.com/in/samuel-akerele-43949082/", image: "/images/team/member-samuel-akerele.png" },
              { name: "Victor Atolagbe", role: "UI/UX Specialist", qualification: " User Research | Wireframing | Prototyping | Usability Testing | Design Tools | Design Principles", link: "https://www.linkedin.com/in/vatolagbe/", image: "/images/team/member-victor-atolagbe.png" },
            ].map((member: any) => (
              <Card key={member.name} className="text-center hover:shadow-lg transition-shadow border-0 bg-white">
                <CardHeader>
                  <a href={member.link} target="_blank" rel="noopener noreferrer">
                    <Image src={member.image} alt={`Portrait of ${member.name}`}
                      className="w-40 h-40 rounded-full mx-auto mb-4 object-cover shadow-lg"
                      width={160}
                      height={160}
                      loading="lazy"
                    />
                    <CardTitle className="text-xl font-semibold">{member.name}</CardTitle>
                    <p className="text-primary">{member.role}</p>
                    <p className="text-muted-foreground text-sm">{member.qualification}</p>
                  </a>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Recognition & Achievements
            </h2>
            <p className="text-xl text-gray-600">
              Celebrating our impact and industry recognition
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Cyber Essentials Plus
              </h3>
              <p className="text-muted-foreground">Certified cybersecurity standards</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Cisco Academy Award
              </h3>
              <p className="text-muted-foreground">1 Year of Service Recognition</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Professional Bronze
              </h3>
              <p className="text-muted-foreground">Salford Students Volunteering</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Keynote Speaker
              </h3>
              <p className="text-muted-foreground">
                Salford University Graduation 2024
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTA
        title="Join Our Growing Community"
        body="Be part of building a more cyber-resilient world. Whether you're an individual, organization, or potential partner, there's a place for you in our mission."
        buttonText1="Get Involved"
      />
    </div>
  );
}
