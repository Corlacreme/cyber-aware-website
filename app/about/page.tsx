"use client";

import Navigation from "@/components/navigation";
import CTA from "@/components/cta";
import Footer from "@/components/footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Users, Brain, Heart, Award, ArrowRight, MapPin } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-purple-100 text-purple-600 mb-6">
                Our Story
              </Badge>
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                Building an Eco-System of{" "}
                <span className="text-purple-600">
                  Cyber-Conscious Community
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                From grassroots community talks in Manchester to partnerships
                with global tech leaders, we've grown into a trusted leader in
                community-focused cyber resilience.
              </p>
              <Link href="/contact">
                <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-8 py-3 text-lg">
                  Join Our Mission
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <img
                src="/images/building-exterior.jpeg"
                alt="Cyber Aware Group headquarters"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="border-0 bg-gradient-to-br from-purple-50 to-pink-50 p-8">
              <CardHeader>
                <CardTitle className="text-2xl text-purple-600">
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-gray-700">
                  To raise awareness, educate, and protect communities from
                  cybercrime and fraud using innovation, partnerships, and
                  people‑first solutions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 bg-gradient-to-br from-purple-50 to-pink-50 p-8">
              <CardHeader>
                <CardTitle className="text-2xl text-purple-600">
                  Our Vision
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-gray-700">
                  A world where everyone is cyber‑resilient, regardless of age,
                  income, or background.
                </p>
              </CardContent>
            </Card>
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
                <p className="text-gray-600 mb-4">
                  Certified to UK Government-backed Cyber Essentials standard
                </p>
                <p className="text-sm text-gray-500">
                  Certificate Date: 16 May 2025
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-purple-200">
              <CardHeader className="text-center">
                <Award className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <CardTitle className="text-xl text-purple-600">
                  Companies House Registered
                </CardTitle>
                <Badge className="bg-purple-100 text-purple-600 mt-2">
                  15818492
                </Badge>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600 mb-4">
                  Registered Private Limited Company in England & Wales
                </p>
                <p className="text-sm text-gray-500">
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
                  <Shield className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle>Trust</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Building confidence in digital safety through transparent,
                  reliable solutions
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow border-0 bg-white">
              <CardHeader>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle>Innovation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Delivering AI‑driven, forward‑thinking solutions for modern
                  cyber challenges
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow border-0 bg-white">
              <CardHeader>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle>Inclusion</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Supporting vulnerable and underrepresented groups in our
                  digital society
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow border-0 bg-white">
              <CardHeader>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle>Resilience</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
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
              { name: "Kolawole Abolarin", role: "Co-Founder", qualification: "Cyber Security Analyst & Consultant | Member Plexal Cyber Runway '23 | Member Plexal and DiSH Accelerator '24 | Cisco Academy Partner/ Instructor", location: "Salford, England, United Kingdom", link: "https://www.linkedin.com/in/kolawole-abolarin/", image: "/images/team/member-kolawole-abolarin.png" },
              { name: "Moses Ayua", role: "Cofounder", qualification: "Technology Risk and Assurance | AI Assurance | Cybersecurity | Digital Audit | Data Analysis", location: "United Kingdom", link:"https://www.linkedin.com/in/mosesayua/", image: "/images/team/member-moses-ayua.png" },
              { name: "Adesola Jolaoso", role: "Co-Founder/Chief Technical Officer", qualification: "GRC Analyst | IT Risk & Compliance | NIST, ISO 27001 | Risk Mitigation | Security Policies | Audit Readiness", location: "Manchester Area, United Kingdom", link: "https://www.linkedin.com/in/adesola-jolaoso/", image: "/images/team/member-adesola-jolaoso.png" },
              { name: "Kodjo Boaz Agnigbagno", role: "Application Security Specialist and Penetration Tester", qualification: "Mandela Washington Fellow 2025 | Cyber security Awareness | CyBlack and VTFoundation Alumni", location: "Lome Commune, Maritime Region, Togo", link: "https://www.linkedin.com/in/boazak/", image: "/images/team/member-kodjo-boaz-agnigbagno.png" },
              { name: "Samuel Akerele", role: "Technical Manager", qualification: "Cybersecurity Analyst | SysOps Engineer | Tech Support | GRC | Innovating Education with Technology", location: "Nigeria", link:"https://www.linkedin.com/in/samuel-akerele-43949082/", image: "/images/team/member-samuel-akerele.png" },
              { name: "Victor Atolagbe", role: "UI/UX Specialist", qualification: " User Research | Wireframing | Prototyping | Usability Testing | Design Tools | Design Principles", location: "NYC, USA", link: "https://www.linkedin.com/in/vatolagbe/", image: "/images/team/member-victor-atolagbe.png" },
            ].map((member: any) => (
              <div key={member.name} className="text-center">
                <a href={member.link} target="_blank" rel="noopener noreferrer">
                  <img src={member.image} alt={`Portrait of ${member.name}`} 
                    className="w-40 h-40 rounded-full mx-auto mb-4 object-cover shadow-lg"
                  />
                  <h3 className="text-xl font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-purple-600">{member.role}</p>
                  <p className="text-gray-500">{member.qualification}</p>
                  <p className="flex items-center justify-center space-x-3 text-gray-500">
                    <MapPin className="h-4 w-4 flex-shrink-0" />
                    {member.location}
                  </p>
                </a>
              </div>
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
                <Award className="h-10 w-10 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Cyber Essentials Plus
              </h3>
              <p className="text-gray-600">Certified cybersecurity standards</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-10 w-10 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Cisco Academy Award
              </h3>
              <p className="text-gray-600">1 Year of Service Recognition</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-10 w-10 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Professional Bronze
              </h3>
              <p className="text-gray-600">Salford Students Volunteering</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-10 w-10 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Keynote Speaker
              </h3>
              <p className="text-gray-600">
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
      <Footer />
    </div>
  );
}
