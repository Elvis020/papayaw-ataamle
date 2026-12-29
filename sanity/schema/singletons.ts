import { CaseIcon } from "@sanity/icons/Case";
import { HomeIcon } from "@sanity/icons/Home";
import { ImagesIcon } from "@sanity/icons/Images";
import { PlayIcon } from "@sanity/icons/Play";
import { UserIcon } from "@sanity/icons/User";
import { defineArrayMember, defineField, defineType } from "sanity";
import { youtubeId } from "../../app/content/youtube";
import { altField, photoField } from "./fields";

const videoList = (name: string, title: string, description: string) =>
  defineField({
    name,
    title,
    description,
    type: "array",
    of: [
      defineArrayMember({
        type: "object",
        name: "video",
        fields: [
          defineField({
            name: "url",
            title: "YouTube link",
            type: "url",
            description: "In YouTube, tap Share, then Copy link, and paste it here.",
            validation: (rule) =>
              rule.required().custom((value) =>
                !value || youtubeId(value) ? true : "That doesn't look like a YouTube video link",
              ),
          }),
          defineField({
            name: "title",
            title: "Title",
            type: "string",
            validation: (rule) => rule.required(),
          }),
        ],
        preview: { select: { title: "title", subtitle: "url" } },
      }),
    ],
  });

export const gallery = defineType({
  name: "gallery",
  title: "Photos",
  type: "document",
  icon: ImagesIcon,
  fields: [
    defineField({
      name: "photos",
      title: "Gallery photos",
      type: "array",
      description:
        "Add several at once, drag to reorder. The first five also appear on the home page.",
      options: { layout: "grid" },
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [altField],
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Photos" }) },
});

export const videos = defineType({
  name: "videos",
  title: "Videos",
  type: "document",
  icon: PlayIcon,
  fields: [
    videoList("clips", "Short clips", "YouTube Shorts. The first four appear on the home page."),
    videoList("full", "Full videos", "Longer sets, interviews and specials."),
  ],
  preview: { prepare: () => ({ title: "Videos" }) },
});

export const brands = defineType({
  name: "brands",
  title: "Brand partners",
  type: "document",
  icon: CaseIcon,
  fields: [
    defineField({
      name: "partners",
      title: "Brand partners",
      type: "array",
      description: "Drag to reorder. The first three appear on the home page.",
      of: [
        defineArrayMember({
          type: "object",
          name: "partner",
          fields: [
            defineField({
              name: "name",
              title: "Brand name",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "role",
              title: "Your role",
              type: "string",
              placeholder: "Brand ambassador",
            }),
            photoField({ name: "photo", title: "Photo" }),
            defineField({
              name: "description",
              title: "What the brand does",
              type: "text",
              rows: 2,
            }),
            defineField({
              name: "url",
              title: "Website",
              type: "url",
              validation: (rule) => rule.uri({ scheme: ["http", "https"] }),
            }),
          ],
          preview: { select: { title: "name", subtitle: "role", media: "photo" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Brand partners" }) },
});

export const about = defineType({
  name: "about",
  title: "About page",
  type: "document",
  icon: UserIcon,
  fields: [
    defineField({
      name: "intro",
      title: "One-line introduction",
      type: "text",
      rows: 2,
      validation: (rule) => rule.required(),
    }),
    photoField({ name: "photo", title: "Portrait", required: true }),
    defineField({
      name: "journey",
      title: "The journey",
      type: "text",
      rows: 8,
      description: "Leave an empty line between paragraphs.",
    }),
    defineField({
      name: "work",
      title: "The work",
      type: "text",
      rows: 8,
      description: "Leave an empty line between paragraphs.",
    }),
    defineField({
      name: "stats",
      title: "Numbers",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "stat",
          fields: [
            defineField({ name: "number", title: "Number", type: "string", placeholder: "500+" }),
            defineField({ name: "label", title: "Label", type: "string", placeholder: "shows" }),
          ],
          preview: { select: { title: "number", subtitle: "label" } },
        }),
      ],
      validation: (rule) => rule.max(4),
    }),
    defineField({
      name: "venues",
      title: "Stages you've played",
      type: "array",
      description: "Venues in the same place are grouped together on the page.",
      of: [
        defineArrayMember({
          type: "object",
          name: "venue",
          fields: [
            defineField({ name: "name", title: "Venue", type: "string" }),
            defineField({ name: "place", title: "City or country", type: "string" }),
          ],
          preview: { select: { title: "name", subtitle: "place" } },
        }),
      ],
    }),
    defineField({
      name: "media",
      title: "TV and radio",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
  ],
  preview: { prepare: () => ({ title: "About page" }) },
});

const optionalLink = (name: string, title: string) =>
  defineField({ name, title, type: "url", group: "contact" });

export const home = defineType({
  name: "home",
  title: "Home page and contact",
  type: "document",
  icon: HomeIcon,
  groups: [
    { name: "home", title: "Home page", default: true },
    { name: "contact", title: "Contact and socials" },
  ],
  fields: [
    defineField({
      name: "tagline",
      title: "Line under your name",
      type: "text",
      rows: 2,
      group: "home",
      validation: (rule) => rule.required().max(140),
    }),
    {
      ...photoField({
        name: "heroPhoto",
        title: "Main photo",
        description:
          "Looks best as a PNG with the background removed (iPhone: hold your finger on yourself in Photos, then Share). An ordinary photo works too.",
        required: true,
      }),
      group: "home",
    },
    defineField({
      name: "highlightTitle",
      title: "Highlight: headline",
      type: "string",
      group: "home",
      description: "The big announcement on the black panel. An award, a tour, a special.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "highlightText",
      title: "Highlight: text",
      type: "text",
      rows: 3,
      group: "home",
    }),
    {
      ...photoField({ name: "highlightPhoto", title: "Highlight: photo", required: true }),
      group: "home",
    },
    defineField({
      name: "whatsapp",
      title: "WhatsApp number for bookings",
      type: "string",
      group: "contact",
      description: "With country code: 233503287620",
      validation: (rule) =>
        rule.required().custom((value) =>
          /^[1-9]\d{7,14}$/.test((value ?? "").replace(/[\s+()-]/g, ""))
            ? true
            : "Start with the country code, like 233503287620",
        ),
    }),
    optionalLink("instagram", "Instagram link"),
    optionalLink("youtube", "YouTube channel link"),
    optionalLink("tiktok", "TikTok link"),
  ],
  preview: { prepare: () => ({ title: "Home page and contact" }) },
});
