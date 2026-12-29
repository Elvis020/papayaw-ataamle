import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./sanity/env";
import { schemaTypes, singletons } from "./sanity/schema";

const singletonNames = new Set<string>(singletons.map((type) => type.name));

export default defineConfig({
  name: "default",
  title: "Papa Yaw Ataamle",
  basePath: "/studio",
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    // Pages can't be created a second time from the "new document" menu.
    templates: (templates) => templates.filter((t) => !singletonNames.has(t.schemaType)),
  },
  document: {
    // ...or deleted, duplicated or unpublished by accident.
    actions: (actions, { schemaType }) =>
      singletonNames.has(schemaType)
        ? actions.filter(
            ({ action }) => action && ["publish", "discardChanges", "restore"].includes(action),
          )
        : actions,
  },
  plugins: [
    structureTool({
      title: "Edit site",
      structure: (S) =>
        S.list()
          .title("What do you want to update?")
          .items([
            S.documentTypeListItem("show").title("Shows"),
            S.divider(),
            ...singletons.map((type) =>
              S.listItem()
                .id(type.name)
                .title(type.title ?? type.name)
                .icon(type.icon)
                .child(
                  S.document()
                    .schemaType(type.name)
                    .documentId(type.name)
                    .title(type.title ?? type.name),
                ),
            ),
          ]),
    }),
  ],
});
