import { revalidatePath } from "next/cache";
import { handleContactSubmission } from "@/lib/contact-submission";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  return handleContactSubmission(request, async (data) => {
    await prisma.contactSubmission.create({ data });
    // A cache failure after a successful database insert must not tell a user to submit again.
    try {
      revalidatePath("/admin/submissions");
    } catch {
      console.error("[contact] Unable to revalidate admin submissions.");
    }
  });
}
