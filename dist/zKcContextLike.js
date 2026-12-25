/* eslint-disable @typescript-eslint/no-explicit-any */
import { z } from "zod";
import { id } from "tsafe/id";
import { assert, is } from "tsafe/assert";
export const zKcContextLike = (() => {
    const zTargetType = z.object({
        realm: z.object({
            name: z.string(),
            registrationEmailAsUsername: z.boolean(),
            editUsernameAllowed: z.boolean(),
            isInternationalizationEnabled: z.boolean(),
            userManagedAccessAllowed: z.boolean()
        }),
        serverBaseUrl: z.string(),
        authUrl: z.string(),
        authServerUrl: z.string(),
        clientId: z.string(),
        resourceUrl: z.string(),
        baseUrl: z.object({
            rawSchemeSpecificPart: z.string(),
            scheme: z.string(),
            authority: z.string(),
            path: z.string()
        }),
        locale: z.string(),
        isAuthorizationEnabled: z.boolean(),
        isLinkedAccountsEnabled: z.boolean(),
        deleteAccountAllowed: z.boolean(),
        updateEmailFeatureEnabled: z.boolean(),
        updateEmailActionEnabled: z.boolean(),
        isViewOrganizationsEnabled: z.boolean(),
        isViewGroupsEnabled: z.boolean(),
        isOid4VciEnabled: z.boolean(),
        isViewApplicationsEnabled: z.boolean().optional(),
        properties: z.record(z.string(), z.union([z.string(), z.undefined()])),
        darkMode: z.boolean(),
        referrerName: z.string().optional(),
        scope: z.string().optional()
    });
    assert();
    return id(zTargetType);
})();
export function logValidationResult(kcContext) {
    try {
        zKcContextLike.parse(kcContext);
    }
    catch (error) {
        assert(is(error));
        console.log({ error: JSON.parse(error.message) });
    }
}
//# sourceMappingURL=zKcContextLike.js.map