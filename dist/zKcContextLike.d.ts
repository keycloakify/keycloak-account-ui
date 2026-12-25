import type { KcContextLike } from "./KcAccountUiLoader";
import { z } from "zod";
export declare const zKcContextLike: z.ZodType<KcContextLike, z.ZodTypeDef, KcContextLike>;
export declare function logValidationResult(kcContext: any): void;
