import { z } from "zod";
import { membershipOptions } from "./membershipOptions";

// Derive category IDs from membershipOptions
const categoryIds = membershipOptions.map((c) => c.id) as [string, ...string[]];

// Map of category -> valid subcategories
export const validSubcategoriesMap: Record<string, string[]> = Object.fromEntries(
  membershipOptions.map((cat) => [cat.id, cat.subcategories.map((sub) => sub.id)])
);

const allSubcategoryIds = membershipOptions.flatMap((c) =>
  c.subcategories.map((s) => s.id)
) as [string, ...string[]];

export const membershipSchema = z
  .object({
    category: z.enum(categoryIds),
    subcategory: z.enum(allSubcategoryIds),
  })
  .superRefine((data, ctx) => {
    const validSubs = validSubcategoriesMap[data.category];
    if (!validSubs || !validSubs.includes(data.subcategory)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["subcategory"],
        message: "This subcategory does not belong to the selected category.",
      });
    }
  });

export type MembershipSchemaData = z.infer<typeof membershipSchema>;
