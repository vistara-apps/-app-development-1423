import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const generateSubjectLines = async ({ campaignGoal, targetAudience, businessInfo }) => {
  try {
    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are an expert email marketing copywriter. Generate compelling email subject lines that maximize open rates."
        },
        {
          role: "user",
          content: `Generate 5 compelling email subject lines for:
          
Business: ${businessInfo}
Campaign Goal: ${campaignGoal}
Target Audience: ${targetAudience}

Requirements:
- Keep under 50 characters
- Create urgency or curiosity
- Avoid spam trigger words
- Personalize when possible
- Focus on benefits

Return only the subject lines, one per line.`
        }
      ],
      max_tokens: 200,
      temperature: 0.8
    });

    const content = response.choices[0].message.content;
    return content.split('\n').filter(line => line.trim()).slice(0, 5);
  } catch (error) {
    console.error('Error generating subject lines:', error);
    // Fallback demo data
    return [
      "🎯 Boost Your Results in Just 7 Days",
      "Last Chance: 50% Off Ends Tonight",
      "The Secret Strategy Everyone's Talking About",
      "Ready to Transform Your Business?",
      "Quick Question About Your Goals..."
    ];
  }
};

export const generateEmailBody = async ({ campaignGoal, targetAudience, businessInfo, subject }) => {
  try {
    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are an expert email marketing copywriter specializing in persuasive, conversion-focused content."
        },
        {
          role: "user",
          content: `Write a persuasive email body for:

Subject Line: ${subject}
Business: ${businessInfo}
Campaign Goal: ${campaignGoal}
Target Audience: ${targetAudience}

Requirements:
- Hook readers immediately
- Address pain points
- Highlight benefits clearly
- Build trust and credibility
- Create urgency
- Include social proof if relevant
- End with clear next steps
- Keep it scannable with short paragraphs
- Conversational tone
- 200-300 words

Structure:
1. Personal greeting
2. Hook/problem identification
3. Solution presentation
4. Benefits and proof
5. Urgency/scarcity
6. Clear call to action`
        }
      ],
      max_tokens: 500,
      temperature: 0.7
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error('Error generating email body:', error);
    return `Hi there!

I hope this email finds you well. I wanted to reach out because I know how challenging it can be to achieve your goals in today's competitive landscape.

That's exactly why I created this solution specifically for ${targetAudience}. After working with hundreds of clients, I've discovered the key strategies that actually work.

Here's what makes this different:
✓ Proven system used by top performers
✓ Step-by-step guidance you can follow
✓ Results you can see in just days

Don't just take my word for it - our clients consistently see remarkable improvements in their results.

But here's the thing: I can only work with a limited number of people to ensure everyone gets the attention they deserve.

Ready to see what's possible for you?

Best regards,
Your Name

P.S. This opportunity won't be available forever. The sooner you start, the sooner you'll see results.`;
  }
};

export const generateCTAOptions = async ({ campaignGoal, emailBody }) => {
  try {
    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are an expert in conversion optimization and CTA design. Generate high-converting call-to-action options."
        },
        {
          role: "user",
          content: `Generate 5 high-converting CTA options for this email:

Campaign Goal: ${campaignGoal}
Email Context: ${emailBody.substring(0, 300)}...

Requirements:
- Action-oriented verbs
- Create urgency
- Benefit-focused
- Clear and specific
- 2-4 words max
- Avoid generic CTAs

Return in this format:
CTA Text | Description of why it works

Example:
Get Started Now | Creates urgency and clear action
Claim Your Spot | Implies scarcity and ownership`
        }
      ],
      max_tokens: 300,
      temperature: 0.8
    });

    const content = response.choices[0].message.content;
    return content.split('\n')
      .filter(line => line.includes('|'))
      .map(line => {
        const [text, description] = line.split('|').map(s => s.trim());
        return {
          text,
          description,
          link: 'https://your-website.com/landing-page'
        };
      })
      .slice(0, 5);
  } catch (error) {
    console.error('Error generating CTA options:', error);
    return [
      {
        text: "Get Started Now",
        description: "Creates urgency and clear action",
        link: "https://your-website.com/get-started"
      },
      {
        text: "Claim Your Spot",
        description: "Implies scarcity and ownership",
        link: "https://your-website.com/claim"
      },
      {
        text: "See How It Works",
        description: "Reduces friction for curious prospects",
        link: "https://your-website.com/demo"
      },
      {
        text: "Start Free Trial",
        description: "Low-risk entry point",
        link: "https://your-website.com/trial"
      },
      {
        text: "Download Guide",
        description: "Valuable lead magnet",
        link: "https://your-website.com/guide"
      }
    ];
  }
};