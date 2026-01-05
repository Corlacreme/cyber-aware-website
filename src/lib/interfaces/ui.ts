/**
 * UI and component interfaces for the CyberAware application.
 *
 * This module defines interfaces for user interface components,
 * charts, and interactive elements.
 *
 * @module interfaces/ui
 */

/**
 * Chart configuration for Recharts integration with theme support.
 *
 * @interface ChartConfig
 * @property {Record<string, object>} [k] - Configuration object for each chart key
 * @property {any} [k.label] - Optional label for the chart element
 * @property {any} [k.icon] - Optional icon component
 * @property {string} [k.color] - Optional color for the chart element
 * @property {Record<string, string>} [k.theme] - Theme-specific color mapping
 */
export type ChartConfig = {
  [k in string]: {
    label?: any;
    icon?: any;
  } & (
    | { color?: string; theme?: never }
    | { color?: never; theme: Record<string, string> }
  );
};

/**
 * Message interface for chat and communication components.
 * 
 * @interface Message
 * @property {string} id - Unique identifier for the message
 * @property {"user" | "assistant"} type - Type of message sender
 * @property {string} content - Message content/text
 * @property {Date} timestamp - When the message was created
 * @property {"low" | "medium" | "high" | "critical"} [riskLevel] - Optional risk level assessment
 * @property {string[]} [recommendations] - Optional list of recommendations
 * @property {any} [data] - Optional additional data
 */
export interface Message {
  id: string;
  type: "user" | "assistant";
  content: string;
  timestamp: Date;
  riskLevel?: "low" | "medium" | "high" | "critical";
  recommendations?: string[];
  data?: any;
}

/**
 * Voice message interface for voice-controlled interactions.
 * 
 * @interface VoiceMessage
 * @property {string} id - Unique identifier for the voice message
 * @property {"user" | "assistant"} type - Type of message sender
 * @property {string} content - Transcribed or generated content
 * @property {Date} timestamp - When the message was created
 * @property {string} [audioUrl] - Optional URL to audio file
 */
export interface VoiceMessage {
  id: string;
  type: "user" | "assistant";
  content: string;
  timestamp: Date;
  audioUrl?: string;
}