import { CalendarIcon } from "@sanity/icons/Calendar";
import { defineField, defineType } from "sanity";
import { photoField } from "./fields";

const WEEKDAYS = [
  "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
];

export const show = defineType({
  name: "show",
  title: "Show",
  type: "document",
  icon: CalendarIcon,
  initialValue: { repeats: "once", city: "Accra" },
  fields: [
    defineField({
      name: "title",
      title: "Show name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    photoField({
      name: "flyer",
      title: "Flyer",
      description: "Upload the flyer as it is. The site shows the whole thing, any shape.",
    }),
    defineField({
      name: "repeats",
      title: "How often?",
      type: "string",
      options: {
        list: [
          { title: "One night only", value: "once" },
          { title: "Every week", value: "weekly" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "date",
      title: "Date",
      type: "date",
      options: { dateFormat: "D MMMM YYYY" },
      description: "The day after the show, it moves to “Past shows” by itself.",
      hidden: ({ document }) => document?.repeats === "weekly",
      validation: (rule) =>
        rule.custom((value, { document }) =>
          document?.repeats === "once" && !value ? "Pick the date of the show" : true,
        ),
    }),
    defineField({
      name: "weekday",
      title: "Which day?",
      type: "string",
      options: { list: WEEKDAYS },
      hidden: ({ document }) => document?.repeats !== "weekly",
      validation: (rule) =>
        rule.custom((value, { document }) =>
          document?.repeats === "weekly" && !value ? "Pick the day of the week" : true,
        ),
    }),
    defineField({
      name: "time",
      title: "Start time",
      type: "string",
      placeholder: "7:30 PM",
    }),
    defineField({
      name: "address",
      title: "Venue and street",
      type: "string",
      placeholder: "Perez Chapel, Dzorwulu Junction",
      description: "Also used for the Directions button.",
    }),
    defineField({ name: "city", title: "City", type: "string" }),
    defineField({
      name: "price",
      title: "Price",
      type: "string",
      placeholder: "GHS 50, or Free",
    }),
    defineField({
      name: "ticketUrl",
      title: "Ticket link",
      type: "url",
      description: "Leave empty if tickets are sold at the door. The button only appears when there is a link.",
    }),
  ],
  orderings: [
    { title: "Newest first", name: "dateDesc", by: [{ field: "date", direction: "desc" }] },
  ],
  preview: {
    select: { title: "title", date: "date", weekday: "weekday", repeats: "repeats", media: "flyer" },
    prepare: ({ title, date, weekday, repeats, media }) => ({
      title,
      subtitle: repeats === "weekly" ? `Every ${weekday ?? "week"}` : (date ?? "No date yet"),
      media,
    }),
  },
});
