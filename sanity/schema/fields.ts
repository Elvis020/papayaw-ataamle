import { defineField, type ImageRule } from "sanity";

/** An image with the crop tool switched on and a plain-language alt text field. */
export function photoField(options: {
  name: string;
  title: string;
  description?: string;
  required?: boolean;
}) {
  const { required, ...field } = options;
  return defineField({
    ...field,
    type: "image",
    options: { hotspot: true },
    fields: [altField],
    validation: required
      ? (rule: ImageRule) => rule.required().assetRequired()
      : undefined,
  });
}

export const altField = defineField({
  name: "alt",
  title: "What's in the photo?",
  type: "string",
  description: "One short sentence. Read aloud to blind visitors and used by Google.",
});
