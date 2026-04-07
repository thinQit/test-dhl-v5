import { z } from "zod";

const monthlyVolumeEnum = z.enum(["1–20", "21–100", "101–500", "500+"]);

export const contactSchema = z
  .object({
    fullName: z.string().min(2).max(120),
    company: z.string().min(2).max(160),
    email: z.string().email().max(254),
    phone: z.string().min(7).max(30).optional(),
    shipmentType: z.string().min(2).max(80).optional(),
    monthlyVolume: monthlyVolumeEnum,
    lanes: z.string().min(2).max(200).optional(),
    origin: z.string().min(2).max(100).optional(),
    destinations: z.string().min(2).max(200).optional(),
    message: z.string().min(10).max(5000),
  })
  .superRefine((data, ctx) => {
    if (!data.lanes && !(data.origin && data.destinations)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message:
          "Provide either 'lanes' or both 'origin' and 'destinations' for shipping context.",
        path: ["lanes"],
      });
    }
  });

export const trackSchema = z.object({
  trackingNumbers: z
    .array(
      z
        .string()
        .trim()
        .min(8, "Tracking number too short")
        .max(40, "Tracking number too long")
    )
    .min(1, "At least one tracking number is required")
    .max(20, "Maximum 20 tracking numbers per request"),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type TrackInput = z.infer<typeof trackSchema>;
