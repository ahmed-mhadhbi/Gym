import { clsx } from "clsx";

export const cn = (...classes: Array<string | undefined | false | null>) => clsx(classes);
