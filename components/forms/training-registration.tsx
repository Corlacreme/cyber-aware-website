"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { CheckCircle, Award, GraduationCap } from "lucide-react"

export default function TrainingRegistration() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    jobTitle: "",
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
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setTimeout(() => {
      setIsSubmitted(true)
    }, 1000)
  }

  const handleInputChange = (field: string, value: string | boolean | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleCertificationChange = (cert: string, checked: boolean) => {
    const currentCerts = formData.certificationGoals
    if (checked) {
      handleInputChange("certificationGoals", [...currentCerts, cert])
    } else {
      handleInputChange(
        "certificationGoals",
        currentCerts.filter((c) => c !== cert),
      )
    }
  }

  if (isSubmitted) {
    return (
      <Card className="max-w-2xl mx-auto border-0 bg-gradient-to-br from-green-50 to-emerald-50">
        <CardContent className="text-center py-12">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Training Registration Received!</h3>
          <p className="text-gray-600 mb-6">
            Thank you for your interest in our cybersecurity training programs. Our training coordinator will contact
            you within 2 business days to discuss your requirements and schedule.
          </p>
          <div className="bg-purple-50 p-4 rounded-lg mb-6">
            <p className="text-sm text-purple-700">
              <strong>Next Steps:</strong> We'll send you a detailed course outline and pricing information based on
              your requirements.
            </p>
          </div>
          <Button
            onClick={() => setIsSubmitted(false)}
            variant="outline"
            className="border-green-600 text-green-600 hover:bg-green-50 bg-transparent"
          >
            Register for Another Course
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="max-w-4xl mx-auto border-0 bg-white shadow-lg">
      <CardHeader className="text-center">
        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <GraduationCap className="h-8 w-8 text-purple-600" />
        </div>
        <CardTitle className="text-3xl text-purple-600">Cybersecurity Training Registration</CardTitle>
        <p className="text-gray-600 mt-2">Professional cybersecurity training and consulting services</p>
        <div className="flex items-center justify-center space-x-2 mt-4">
          <Award className="h-4 w-4 text-orange-600" />
          <span className="text-sm text-orange-600 font-medium">Official Cisco Networking Academy Partner</span>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="mt-1"
                  required
                />
              </div>
              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="mt-1"
                  required
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className="mt-1"
                  required
                />
              </div>
              <div>
                <Label htmlFor="jobTitle">Job Title/Role</Label>
                <Input
                  id="jobTitle"
                  value={formData.jobTitle}
                  onChange={(e) => handleInputChange("jobTitle", e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>
            <div className="mt-4">
              <Label htmlFor="organization">Organization/Company</Label>
              <Input
                id="organization"
                value={formData.organization}
                onChange={(e) => handleInputChange("organization", e.target.value)}
                className="mt-1"
              />
            </div>
          </div>

          {/* Training Requirements */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Training Requirements</h3>
            <div className="space-y-4">
              <div>
                <Label>Training Type *</Label>
                <RadioGroup
                  value={formData.trainingType}
                  onValueChange={(value) => handleInputChange("trainingType", value)}
                  className="mt-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="cisco-essentials" id="cisco-essentials" />
                    <Label htmlFor="cisco-essentials">Cisco IT Essentials</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="cisco-cybersecurity" id="cisco-cybersecurity" />
                    <Label htmlFor="cisco-cybersecurity">Cisco Cybersecurity Technician</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="soc-skills" id="soc-skills" />
                    <Label htmlFor="soc-skills">SOC Skills Training</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="sme-workshop" id="sme-workshop" />
                    <Label htmlFor="sme-workshop">SME Cybersecurity Workshop</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="council-training" id="council-training" />
                    <Label htmlFor="council-training">Council/Public Sector Training</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="custom" id="custom" />
                    <Label htmlFor="custom">Custom Training Program</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="courseLevel">Course Level</Label>
                  <Select onValueChange={(value) => handleInputChange("courseLevel", value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                      <SelectItem value="mixed">Mixed levels</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="preferredFormat">Preferred Format</Label>
                  <Select onValueChange={(value) => handleInputChange("preferredFormat", value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="in-person">In-person</SelectItem>
                      <SelectItem value="virtual">Virtual/Online</SelectItem>
                      <SelectItem value="hybrid">Hybrid</SelectItem>
                      <SelectItem value="self-paced">Self-paced online</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="groupSize">Number of Participants</Label>
                  <Select onValueChange={(value) => handleInputChange("groupSize", value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select group size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Individual training</SelectItem>
                      <SelectItem value="2-5">2-5 people</SelectItem>
                      <SelectItem value="6-15">6-15 people</SelectItem>
                      <SelectItem value="16-30">16-30 people</SelectItem>
                      <SelectItem value="30+">30+ people</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="experience">Current Experience Level</Label>
                  <Select onValueChange={(value) => handleInputChange("experience", value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select experience" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">No cybersecurity experience</SelectItem>
                      <SelectItem value="basic">Basic IT knowledge</SelectItem>
                      <SelectItem value="some">Some cybersecurity knowledge</SelectItem>
                      <SelectItem value="experienced">Experienced IT professional</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          {/* Certification Goals */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Certification Goals (Optional)</h3>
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
                <div key={cert} className="flex items-center space-x-2">
                  <Checkbox
                    id={cert}
                    checked={formData.certificationGoals.includes(cert)}
                    onCheckedChange={(checked) => handleCertificationChange(cert, checked as boolean)}
                  />
                  <Label htmlFor={cert} className="text-sm">
                    {cert}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Budget and Timeline */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Budget and Timeline</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="budget">Budget Range (Optional)</Label>
                <Select onValueChange={(value) => handleInputChange("budget", value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select budget range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="under-500">Under £500</SelectItem>
                    <SelectItem value="500-1000">£500 - £1,000</SelectItem>
                    <SelectItem value="1000-2500">£1,000 - £2,500</SelectItem>
                    <SelectItem value="2500-5000">£2,500 - £5,000</SelectItem>
                    <SelectItem value="over-5000">Over £5,000</SelectItem>
                    <SelectItem value="discuss">Prefer to discuss</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="timeline">Preferred Start Date</Label>
                <Select onValueChange={(value) => handleInputChange("timeline", value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select timeline" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="asap">As soon as possible</SelectItem>
                    <SelectItem value="1-month">Within 1 month</SelectItem>
                    <SelectItem value="2-3-months">2-3 months</SelectItem>
                    <SelectItem value="3-6-months">3-6 months</SelectItem>
                    <SelectItem value="flexible">Flexible</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div>
            <Label htmlFor="customRequirements">Custom Requirements or Questions</Label>
            <Textarea
              id="customRequirements"
              value={formData.customRequirements}
              onChange={(e) => handleInputChange("customRequirements", e.target.value)}
              className="mt-1"
              placeholder="Tell us about any specific training needs, industry requirements, or questions you have..."
            />
          </div>

          {/* Consent */}
          <div className="flex items-start space-x-2">
            <Checkbox
              id="consent"
              checked={formData.consent}
              onCheckedChange={(checked) => handleInputChange("consent", checked as boolean)}
              required
            />
            <Label htmlFor="consent" className="text-sm text-gray-600">
              I consent to Cyber Aware Group contacting me about training programs and related cybersecurity services. I
              understand my data will be handled according to GDPR guidelines. *
            </Label>
          </div>

          <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 text-lg">
            Register for Training
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
