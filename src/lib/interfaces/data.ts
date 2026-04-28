/**
 * Data interfaces for the CyberAware application.
 * 
 * This module defines interfaces for various data structures used throughout
 * the application, including events, features, testimonials, resources, and more.
 * 
 * @module interfaces/data
 */

/**
 * Represents a social media post with platform information and content.
 * 
 * @interface SocialMediaPost
 * @property {string} platform - The social media platform name
 * @property {string} icon - Emoji or icon representing the platform
 * @property {string} color - CSS class for platform color styling
 * @property {string} content - The post content/text
 * @property {string} timeAgo - Human-readable time since post (e.g., "2 hours ago")
 */
export interface SocialMediaPost {
  platform: string;
  icon: string;
  color: string;
  content: string;
  timeAgo: string;
}

/**
 * Represents a testimonial from a user or client.
 * 
 * @interface Testimonial
 * @property {string} quote - The testimonial text/content
 * @property {string} author - The name of the person giving the testimonial
 */
export interface Testimonial {
  quote: string;
  author: string;
}

/**
 * Represents a resource with metadata and optional link.
 * 
 * @interface Resource
 * @property {string} title - The resource title
 * @property {string} description - Detailed description of the resource
 * @property {string} icon - Emoji or icon representing the resource
 * @property {string} imageSrc - Path to the resource image
 * @property {string} [link] - Optional link to the resource
 */
export interface Resource {
  title: string;
  description: string;
  icon: string;
  imageSrc: string;
  link?: string;
}

/**
 * Represents a menu item for navigation.
 * 
 * @interface MenuItem
 * @property {string} path - The URL path for the menu item
 * @property {string} label - The display label for the menu item
 */
export interface MenuItem {
  path: string;
  label: string;
}

/**
 * Represents a learning item or educational content.
 * 
 * @interface LearnItem
 * @property {string} icon - Emoji or icon representing the learning topic
 * @property {string} title - The learning item title
 * @property {string} description - Detailed description of the learning content
 * @property {string} link - URL to the learning resource
 */
export interface LearnItem {
  icon: string;
  title: string;
  description: string;
  link: string;
}

/**
 * Represents a feature or capability of the CyberAware platform.
 * 
 * @interface Feature
 * @property {string} title - The feature title
 * @property {string} description - Detailed description of the feature
 * @property {string} icon - Emoji or icon representing the feature
 */
export interface Feature {
  title: string;
  description: string;
  icon: string;
}

/**
 * Represents an event with date, time, and location information.
 * 
 * @interface Event
 * @property {string} title - The event title
 * @property {string} description - Detailed description of the event
 * @property {string} date - Event date in human-readable format
 * @property {string} time - Event time in human-readable format
 * @property {string} location - Physical or virtual location of the event
 * @property {number} rating - User rating for the event (0-5)
 * @property {boolean} favorite - Whether the event is marked as a favorite
 */
export interface Event {
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  rating: number;
  favorite: boolean;
}

/**
 * Represents a phishing scenario for training or testing purposes.
 * 
 * @interface PhishingScenario
 * @property {number} id - Unique identifier for the scenario
 * @property {"email" | "sms" | "call" | "social" | "video" | "qr" | "app" | "website"} type - Type of phishing attack
 * @property {string} category - Category of the threat (traditional, ai_powered, etc.)
 * @property {string} title - Brief title describing the scenario
 * @property {string} [icon] - Optional emoji or icon representing the scenario
 * @property {string} content - Full content of the phishing attempt
 * @property {string} sender - Who appears to be sending the message
 * @property {string} context - Context in which the scenario occurs
 * @property {boolean} isPhishing - Whether this is a phishing attempt
 * @property {"easy" | "medium" | "hard" | "expert"} difficulty - Difficulty level
 * @property {string[]} redFlags - List of red flags indicating phishing
 * @property {string} [legitimateAlternative] - What a legitimate version would look like
 * @property {string} [aiTechnique] - AI technique used (if applicable)
 * @property {string} explanation - Explanation of why it's/isn't phishing
 * @property {string[]} preventionTips - Tips to prevent falling for similar attacks
 */
export interface PhishingScenario {
  id: number;
  type: "email" | "sms" | "call" | "social" | "video" | "qr" | "app" | "website";
  category: string;
  title: string;
  icon?: string;
  content: string;
  sender: string;
  context: string;
  isPhishing: boolean;
  difficulty: "easy" | "medium" | "hard" | "expert";
  redFlags: string[];
  legitimateAlternative?: string;
  aiTechnique?: string;
  explanation: string;
  preventionTips: string[];
}

/**
 * Represents trend data for cybercrime categories.
 * 
 * @interface TrendData
 * @property {string} category - The cybercrime category
 * @property {string} title - Human-readable title for the category
 * @property {"low" | "medium" | "high" | "critical"} severity - Threat severity level
 * @property {string} growth - Growth percentage or trend information
 * @property {string} description - Detailed description of the trend
 * @property {string[]} commonScams - List of common scams in this category
 * @property {string[]} targetDemographics - Target demographics for this threat
 * @property {string[]} preventionTips - Prevention tips and advice
 * @property {string[]} realExamples - Real-world examples of this threat
 * @property {string[]} reportingChannels - How to report incidents of this type
 */
export interface TrendData {
  category: string;
  title: string;
  severity: "low" | "medium" | "high" | "critical";
  growth: string;
  description: string;
  commonScams: string[];
  targetDemographics: string[];
  preventionTips: string[];
  realExamples: string[];
  reportingChannels: string[];
}

/**
 * Represents a chat message with enhanced metadata for the chatbot system.
 * 
 * @interface ChatbotMessage
 * @property {string} id - Unique identifier for the message
 * @property {"user" | "bot"} type - Type of message (user input or bot response)
 * @property {string} content - The message content
 * @property {Date} timestamp - When the message was created
 * @property {string} [riskLevel] - Risk level assessment (low, medium, high, critical)
 * @property {string[]} [recommendations] - Security recommendations related to the message
 * @property {MessageMetadata} [metadata] - Additional metadata for chatbot responses
 */
export interface ChatbotMessage {
  id: string;
  type: "user" | "bot";
  content: string;
  timestamp: Date;
  riskLevel?: string;
  recommendations?: string[];
  metadata?: MessageMetadata;
}

/**
 * Represents metadata for chatbot messages with response mechanism and quality information.
 * 
 * @interface MessageMetadata
 * @property {string} [responseMechanism] - The mechanism used to generate the response (cache, eliza, mock, llm)
 * @property {number} [qualityScore] - Quality score of the response (0-100)
 * @property {number} [educationalValue] - Educational value of the response (0-100)
 * @property {number} [responseTime] - Response time in milliseconds
 * @property {number} [userSatisfaction] - User satisfaction score (0-100)
 */
export interface MessageMetadata {
  responseMechanism?: string;
  qualityScore?: number;
  educationalValue?: number;
  responseTime?: number;
  userSatisfaction?: number;
}

/**
 * Universal choice structure for learning modules.
 */
export interface LearningChoice {
  text: string;
  isCorrect: boolean;
  feedback: string;
}

/**
 * Universal scenario structure for learning modules.
 */
export interface LearningScenario {
  id: string | number;
  title: string;
  description: string;
  choices: LearningChoice[];
}

/**
 * @deprecated Use LearningChoice instead
 */
export interface IncidentChoice extends LearningChoice {}

/**
 * @deprecated Use LearningScenario instead
 */
export interface IncidentScenario extends LearningScenario {}

/**
 * @deprecated Use LearningChoice instead
 */
export interface DataPrivacyChoice extends LearningChoice {}

/**
 * @deprecated Use LearningScenario instead
 */
export interface DataPrivacyScenario extends LearningScenario {}