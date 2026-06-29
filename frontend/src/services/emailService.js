import emailjs from "@emailjs/browser";

const SERVICE_ID = "service_v24z4ih";
const TEMPLATE_ID = "template_vvtid2b";
const PUBLIC_KEY = "BbHUt1Q3TSQYvcRs7";

export async function sendStatusEmail({
  user_name,
  user_email,
  report_id,
  status,
  department,
  priority,
}) {
  try {
    await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        user_name,
        user_email,
        report_id,
        status,
        department,
        priority,
      },
      PUBLIC_KEY
    );

    return true;
  } catch (error) {
    console.error("Email Error:", error);
    return false;
  }
}