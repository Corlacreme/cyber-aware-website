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
import { CheckCircle, Users } from "lucide-react"

export default function ProgramRegistration() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    organization: "",
    programType: "",
    groupSize: "",
    experience: "",
    accessibility: "",
    preferredDate: "",
    specificNeeds: "",
    consent: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setTimeout(() => {
      setIsSubmitted(true)
    }, 1000)
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (isSubmitted) {
    return (
      <Card className="max-w-2xl mx-auto border-0 bg-gradient-to-br from-green-50 to-emerald-50">
        <CardContent className="text-center py-12">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Registration Successful!</h3>
          <p className="text-gray-600 mb-6">
            Thank you for registering for our cybercrime awareness program. We'll contact you within 48 hours to confirm
            your spot and provide program details.
          </p>
          <Button
            onClick={() => setIsSubmitted(false)}
            variant="outline"
            className="border-green-600 text-green-600 hover:bg-green-50 bg-transparent"
          >
            Register Another Person
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="max-w-4xl mx-auto border-0 bg-white shadow-lg">
      <CardHeader className="text-center">
        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Users className="h-8 w-8 text-purple-600" />
        </div>
        <CardTitle className="text-3xl text-purple-600">Community Program Registration</CardTitle>
        <p className="text-gray-600 mt-2">
          Join our cybercrime awareness programs designed for vulnerable groups and communities
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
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
                <Label htmlFor="age">Age Group</Label>
                <Select onValueChange={(value) => handleInputChange("age", value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select age group" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="under-18">Under 18</SelectItem>
                    <SelectItem value="18-25">18-25</SelectItem>
                    <SelectItem value="26-40">26-40</SelectItem>
                    <SelectItem value="41-60">41-60</SelectItem>
                    <SelectItem value="over-60">Over 60</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Program Details */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Program Details</h3>
            <div className="space-y-4">
              <div>
                <Label>Program Type *</Label>
                <RadioGroup
                  value={formData.programType}
                  onValueChange={(value) => handleInputChange("programType", value)}
                  className="mt-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="community-awareness" id="community-awareness" />
                    <Label htmlFor="community-awareness">Community Awareness Workshop</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="parent-teen" id="parent-teen" />
                    <Label htmlFor="parent-teen">Parent & Teen Safety Program</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="vulnerable-groups" id="vulnerable-groups" />
                    <Label htmlFor="vulnerable-groups">Vulnerable Groups Session</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="escape-room" id="escape-room" />
                    <Label htmlFor="escape-room">Cyber Escape Room Experience</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="groupSize">Group Size</Label>
                  <Select onValueChange={(value) => handleInputChange("groupSize", value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select group size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="individual">Individual</SelectItem>
                      <SelectItem value="2-5">2-5 people</SelectItem>
                      <SelectItem value="6-15">6-15 people</SelectItem>
                      <SelectItem value="16-30">16-30 people</SelectItem>
                      <SelectItem value="30+">30+ people</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="experience">Cybersecurity Experience</Label>
                  <Select onValueChange={(value) => handleInputChange("experience", value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select experience level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">No experience</SelectItem>
                      <SelectItem value="basic">Basic knowledge</SelectItem>
                      <SelectItem value="intermediate">Some experience</SelectItem>
                      <SelectItem value="advanced">Advanced user</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="organization">Organization/Community Group</Label>
                <Input
                  id="organization"
                  value={formData.organization}
                  onChange={(e) => handleInputChange("organization", e.target.value)}
                  className="mt-1"
                  placeholder="e.g., Manchester Community Center, Local School"
                />
              </div>
            </div>
          </div>

          {/* Accessibility & Preferences */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Accessibility & Preferences</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="accessibility">Accessibility Requirements</Label>
                <Textarea
                  id="accessibility"
                  value={formData.accessibility}
                  onChange={(e) => handleInputChange("accessibility", e.target.value)}
                  className="mt-1"
                  placeholder="Please describe any accessibility needs or accommodations required"
                />
              </div>
              <div>
                <Label htmlFor="preferredDate">Preferred Date/Time</Label>
                <Input
                  id="preferredDate"
                  value={formData.preferredDate}
                  onChange={(e) => handleInputChange("preferredDate", e.target.value)}
                  className="mt-1"
                  placeholder="e.g., Weekends, Evenings, Specific dates"
                />
              </div>
              <div>
                <Label htmlFor="specificNeeds">Specific Learning Needs</Label>
                <Textarea
                  id="specificNeeds"
                  value={formData.specificNeeds}
                  onChange={(e) => handleInputChange("specificNeeds", e.target.value)}
                  className="mt-1"
                  placeholder="Any specific cybersecurity topics you'd like to focus on?"
                />
              </div>
            </div>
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
              I consent to Cyber Aware Group contacting me about this program and future cybersecurity initiatives. I
              understand that my data will be handled according to GDPR guidelines. *
            </Label>
          </div>

          <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 text-lg">
            Register for Program
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
