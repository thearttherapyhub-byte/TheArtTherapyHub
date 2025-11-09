import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const ToolkitRequestSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
  email: z.string().email("Invalid email address").max(255, "Email must be less than 255 characters"),
});

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    
    // Validate input
    const validationResult = ToolkitRequestSchema.safeParse(body);
    if (!validationResult.success) {
      console.error("Validation error:", validationResult.error);
      return new Response(
        JSON.stringify({ 
          error: "Invalid input", 
          details: validationResult.error.errors 
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const { name, email } = validationResult.data;
    const safeName = escapeHtml(name);

    console.log("Sending toolkit to:", email, "for:", safeName);

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Art Therapy Hub <onboarding@resend.dev>",
        to: [email],
        subject: "Your Free Art Therapy Toolkit is Here! 🎨",
        html: `
          <!DOCTYPE html>
          <html>
            <head>
              <style>
                body {
                  font-family: 'Arial', sans-serif;
                  line-height: 1.6;
                  color: #333;
                  max-width: 600px;
                  margin: 0 auto;
                  padding: 20px;
                }
                .header {
                  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                  color: white;
                  padding: 30px;
                  text-align: center;
                  border-radius: 10px 10px 0 0;
                }
                .content {
                  background: #f9f9f9;
                  padding: 30px;
                  border-radius: 0 0 10px 10px;
                }
                .toolkit-item {
                  background: white;
                  padding: 15px;
                  margin: 15px 0;
                  border-left: 4px solid #667eea;
                  border-radius: 5px;
                }
                .button {
                  display: inline-block;
                  background: #667eea;
                  color: white;
                  padding: 12px 30px;
                  text-decoration: none;
                  border-radius: 5px;
                  margin: 20px 0;
                }
                .footer {
                  text-align: center;
                  margin-top: 30px;
                  color: #666;
                  font-size: 14px;
                }
              </style>
            </head>
            <body>
              <div class="header">
                <h1>🎨 Your Free Art Therapy Toolkit</h1>
              </div>
              <div class="content">
                <p>Hi ${safeName},</p>
                <p>Thank you for your interest in our free art therapy toolkit! We're excited to share these resources with you.</p>
                
                <h2>What's Included:</h2>
                
                <div class="toolkit-item">
                  <h3>📄 Printable Art Therapy Activities</h3>
                  <p>Ready-to-use exercises designed for various age groups and therapeutic goals. Perfect for both individual and group sessions.</p>
                </div>
                
                <div class="toolkit-item">
                  <h3>📖 Art Therapy Journal</h3>
                  <p>A structured journal template for clients to document their creative journey, reflections, and healing process.</p>
                </div>
                
                <div class="toolkit-item">
                  <h3>🧘 Guided Meditation</h3>
                  <p>A calming audio meditation to share with clients for grounding, relaxation, and centering before creative work.</p>
                </div>
                
                <p style="text-align: center;">
                  <a href="#" class="button">Download Your Toolkit</a>
                </p>
                
                <p>These trauma-informed tools are designed to help your clients express, reflect, and heal at their own pace. Whether you're working with children, teens, or adults, this toolkit offers accessible, therapist-friendly resources to enrich your sessions.</p>
                
                <p>If you have any questions or feedback, we'd love to hear from you!</p>
                
                <p>Best regards,<br>The Art Therapy Hub Team</p>
              </div>
              <div class="footer">
                <p>You're receiving this email because you requested our free art therapy toolkit.</p>
                <p>If you didn't request this, you can safely ignore this email.</p>
              </div>
            </body>
          </html>
        `,
      }),
    });

    if (!emailResponse.ok) {
      const error = await emailResponse.text();
      console.error("Resend API error:", error);
      throw new Error(`Failed to send email: ${error}`);
    }

    const data = await emailResponse.json();
    console.log("Email sent successfully:", data);

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    console.error("Error in send-toolkit function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
