declare module 'rss-parser' {
  export interface ParserOptions {
    customFields?: {
      item?: (string | string[])[];
      feed?: string[];
    };
    headers?: Record<string, string>;
    timeout?: number;
  }

  export default class Parser {
    constructor(options?: ParserOptions);
    parseURL(url: string): Promise<any>;
    parseString(xml: string): Promise<any>;
  }
}