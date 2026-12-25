import { type ReactElement } from "react";
export type KcContextLike = {
    realm: {
        name: string;
        registrationEmailAsUsername: boolean;
        editUsernameAllowed: boolean;
        isInternationalizationEnabled: boolean;
        userManagedAccessAllowed: boolean;
    };
    serverBaseUrl: string;
    authUrl: string;
    authServerUrl: string;
    clientId: string;
    resourceUrl: string;
    baseUrl: {
        rawSchemeSpecificPart: string;
        scheme: string;
        authority: string;
        path: string;
    };
    locale: string;
    isAuthorizationEnabled: boolean;
    isLinkedAccountsEnabled: boolean;
    deleteAccountAllowed: boolean;
    updateEmailFeatureEnabled: boolean;
    updateEmailActionEnabled: boolean;
    isViewOrganizationsEnabled: boolean;
    isViewGroupsEnabled: boolean;
    isOid4VciEnabled: boolean;
    /** Only defined since Keycloak 26.7 */
    isViewApplicationsEnabled?: boolean;
    properties: Record<string, string | undefined>;
    /**
     * Misleading name: this value does not indicate whether the app should render in dark or light mode.
     *
     * - If `darkMode === false`, the theme is NOT ALLOWED to render in dark mode under any circumstances.
     *   (Configured in the Admin Console.)
     * - If `darkMode === true`, dark mode is permitted.
     */
    darkMode: boolean;
    referrerName?: string;
    scope?: string;
};
export declare function createGetKcContext<KcContext extends KcContextLike>(): {
    getKcContext: () => {
        kcContext: KcContext;
    };
};
type LazyExoticComponentLike = {
    _result: unknown;
};
export type KcAccountUiLoaderProps = {
    kcContext: KcContextLike;
    KcAccountUi: LazyExoticComponentLike;
    loadingFallback?: ReactElement<any, any>;
};
export declare function KcAccountUiLoader(props: KcAccountUiLoaderProps): import("react/jsx-runtime").JSX.Element;
export {};
