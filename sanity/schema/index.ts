import { show } from "./show";
import { about, brands, gallery, home, videos } from "./singletons";

/** Pages that exist exactly once. The document ID is the same as the type name. */
export const singletons = [gallery, videos, brands, about, home];
export const schemaTypes = [show, ...singletons];
