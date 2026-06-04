export type IntakeType = "service_request" | "consultation_call" | "course_enrollment" | "general_lead";

export type PortfolioLeadPayload = {
  intakeType: IntakeType;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  course?: string;
  budget?: string;
  timeline?: string;
  preferredDate?: string;
  timezone?: string;
  experienceLevel?: string;
  message: string;
};

export type PortfolioLeadResponse = {
  ok: boolean;
  leadId?: string;
  message: string;
};

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export async function submitPortfolioLead(payload: PortfolioLeadPayload): Promise<PortfolioLeadResponse> {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error("Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your environment.");
  }

  const response = await fetch(`${supabaseUrl}/functions/v1/portfolio-intake`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${supabaseAnonKey}`,
      apikey: supabaseAnonKey,
    },
    body: JSON.stringify(payload),
  });

  const result = (await response.json().catch(() => ({
    ok: false,
    message: "Unable to parse backend response.",
  }))) as PortfolioLeadResponse;

  if (!response.ok || !result.ok) {
    throw new Error(result.message || "Unable to submit your request right now.");
  }

  return result;
}
