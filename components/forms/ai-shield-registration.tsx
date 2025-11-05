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
import { CheckCircle, Brain, Shield } from "lucide-react"

export default function AIShieldRegistration() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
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

  const handleConcernChange = (concern: string, checked: boolean) => {
    const currentConcerns = formData.primaryConcerns
    if (checked) {
      handleInputChange("primaryConcerns", [...currentConcerns, concern])
    } else {
      handleInputChange(
        "primaryConcerns",
        currentConcerns.filter((c) => c !== concern),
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
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Welcome to AI Shield Sentinel Beta!</h3>
          <p className="text-gray-600 mb-6">
            Your registration has been received. Our team will review your application and contact you within 3-5
            business days with next steps and beta access details.
          </p>
          <div className="bg-purple-50 p-4 rounded-lg mb-6">
            <p className="text-sm text-purple-700">
              <strong>What's Next:</strong> You'll receive an email with your beta access credentials and a personalized
              onboarding session.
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
    )
  }

  return (
    <Card className="max-w-4xl mx-auto border-0 bg-white shadow-lg">
      <CardHeader className="text-center">
        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Brain className="h-8 w-8 text-purple-600" />
        </div>
        <CardTitle className="text-3xl text-purple-600">AI Shield Sentinel Beta Registration</CardTitle>
        <p className="text-gray-600 mt-2">Join our exclusive beta program for AI-powered cybersecurity protection</p>
        <div className="flex items-center justify-center space-x-2 mt-4">
          <Shield className="h-4 w-4 text-green-600" />
          <span className="text-sm text-green-600 font-medium">Microsoft Supported • GDPR Compliant</span>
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
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="organization">Organization Name</Label>
                <Input
                  id="organization"
                  value={formData.organization}
                  onChange={(e) => handleInputChange("organization", e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>
          </div>

          {/* Organization Details */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Organization Details</h3>
            <div className="space-y-4">
              <div>
                <Label>Organization Type *</Label>
                <RadioGroup
                  value={formData.organizationType}
                  onValueChange={(value) => handleInputChange("organizationType", value)}
                  className="mt-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="sme" id="sme" />
                    <Label htmlFor="sme">Small/Medium Enterprise (SME)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="startup" id="startup" />
                    <Label htmlFor="startup">Startup</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="community" id="community" />
                    <Label htmlFor="community">Community Organization</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="council" id="council" />
                    <Label htmlFor="council">Local Council/Government</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="individual" id="individual" />
                    <Label htmlFor="individual">Individual/Family</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="teamSize">Team/Organization Size</Label>
                  <Select onValueChange={(value) => handleInputChange("teamSize", value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-5">1-5 people</SelectItem>
                      <SelectItem value="6-20">6-20 people</SelectItem>
                      <SelectItem value="21-50">21-50 people</SelectItem>
                      <SelectItem value="51-100">51-100 people</SelectItem>
                      <SelectItem value="100+">100+ people</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="userType">Primary User Type</Label>
                  <Select onValueChange={(value) => handleInputChange("userType", value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select user type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vulnerable-individual">Vulnerable Individual</SelectItem>
                      <SelectItem value="family">Family</SelectItem>
                      <SelectItem value="business-owner">Business Owner</SelectItem>
                      <SelectItem value="it-manager">IT Manager</SelectItem>
                      <SelectItem value="community-leader">Community Leader</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          {/* Security Assessment */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Security Posture</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="currentSecurity">Current Cybersecurity Measures</Label>
                <Select onValueChange={(value) => handleInputChange("currentSecurity", value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select current security level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No formal security measures</SelectItem>
                    <SelectItem value="basic">Basic antivirus/firewall</SelectItem>
                    <SelectItem value="intermediate">Some security tools and policies</SelectItem>
                    <SelectItem value="advanced">Comprehensive security program</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Primary Security Concerns (Select all that apply)</Label>
                <div className="mt-2 space-y-2">
                  {[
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
                  ].map((concern) => (
                    <div key={concern} className="flex items-center space-x-2">
                      <Checkbox
                        id={concern}
                        checked={formData.primaryConcerns.includes(concern)}
                        onCheckedChange={(checked) => handleConcernChange(concern, checked as boolean)}
                      />
                      <Label htmlFor={concern} className="text-sm">
                        {concern}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="techComfort">Technology Comfort Level</Label>
                <Select onValueChange={(value) => handleInputChange("techComfort", value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select comfort level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner - Need simple solutions</SelectItem>
                    <SelectItem value="intermediate">Intermediate - Comfortable with most tech</SelectItem>
                    <SelectItem value="advanced">Advanced - Tech-savvy user</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Implementation Details */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Implementation Preferences</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="timeline">Preferred Implementation Timeline</Label>
                <Select onValueChange={(value) => handleInputChange("timeline", value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select timeline" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="immediate">Immediate (within 1 month)</SelectItem>
                    <SelectItem value="short">Short-term (1-3 months)</SelectItem>
                    <SelectItem value="medium">Medium-term (3-6 months)</SelectItem>
                    <SelectItem value="long">Long-term (6+ months)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="budget">Budget Range (Optional)</Label>
                <Select onValueChange={(value) => handleInputChange("budget", value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select budget range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="free">Free/Community rate</SelectItem>
                    <SelectItem value="low">£50-200/month</SelectItem>
                    <SelectItem value="medium">£200-500/month</SelectItem>
                    <SelectItem value="high">£500+/month</SelectItem>
                    <SelectItem value="enterprise">Enterprise pricing</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div>
            <Label htmlFor="specificRequirements">Specific Requirements or Questions</Label>
            <Textarea
              id="specificRequirements"
              value={formData.specificRequirements}
              onChange={(e) => handleInputChange("specificRequirements", e.target.value)}
              className="mt-1"
              placeholder="Tell us about any specific cybersecurity challenges or requirements you have..."
            />
          </div>

          {/* Consent */}
          <div className="space-y-3">
            <div className="flex items-start space-x-2">
              <Checkbox
                id="betaConsent"
                checked={formData.betaConsent}
                onCheckedChange={(checked) => handleInputChange("betaConsent", checked as boolean)}
                required
              />
              <Label htmlFor="betaConsent" className="text-sm text-gray-600">
                I understand this is a beta program and agree to provide feedback to help improve AI Shield Sentinel. *
              </Label>
            </div>
            <div className="flex items-start space-x-2">
              <Checkbox
                id="dataConsent"
                checked={formData.dataConsent}
                onCheckedChange={(checked) => handleInputChange("dataConsent", checked as boolean)}
                required
              />
              <Label htmlFor="dataConsent" className="text-sm text-gray-600">
                I consent to Cyber Aware Group processing my data for AI Shield Sentinel beta program purposes, in
                accordance with GDPR guidelines. *
              </Label>
            </div>
          </div>

          <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 text-lg">
            Join AI Shield Sentinel Beta
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
