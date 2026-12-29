import { isSupabaseConfigured, supabase } from '../supabaseClient';

export interface NewAppointmentInput {
  customerName: string;
  mobileNumber: string;
  selectedServices: string[];
  appointmentDate: string;
  appointmentTime: string;
  message: string;
}

/**
 * Inserts a new appointment request into the live Supabase `public.appointments` table.
 * Matches exact schema columns:
 * customer_name, mobile_number, selected_services, appointment_date, appointment_time, message, status
 */
export async function saveAppointmentToSupabase(
  input: NewAppointmentInput
): Promise<{ saved: boolean; error?: string }> {
  if (!isSupabaseConfigured || !supabase) {
    return { saved: false };
  }

  try {
    const { error } = await supabase.from('appointments').insert({
      customer_name: input.customerName.trim(),
      mobile_number: input.mobileNumber.trim() || null,
      selected_services: input.selectedServices,
      appointment_date: input.appointmentDate,
      appointment_time: input.appointmentTime,
      message: input.message.trim() || null,
      status: 'pending',
    });

    if (error) {
      console.error('Supabase appointments insert error:', error.message);
      return { saved: false, error: error.message };
    }

    return { saved: true };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Network error';
    console.error('Supabase appointments insert exception:', msg);
    return { saved: false, error: msg };
  }
}
