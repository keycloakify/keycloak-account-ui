/* eslint-disable @typescript-eslint/no-explicit-any */
import { Suspense, useMemo, type LazyExoticComponent, type ReactElement } from "react";
import { assert, is, type Equals } from "tsafe/assert";
//import { logValidationResult } from "./zKcContextLike";

import type { AccountEnvironment as Environment_target } from "@keycloak/keycloak-account-ui";

type Environment = {
    /**
     * The URL to the root of the Keycloak server, including the path if present, this is **NOT** always equivalent to the URL of the Admin Console.
     * For example, the Keycloak server could be hosted on `auth.example.com` and Admin Console may be hosted on `admin.example.com/some/path`.
     *
     * Note that this URL is normalized not to include a trailing slash, so take this into account when constructing URLs.
     *
     * @see {@link https://www.keycloak.org/server/hostname#_administration_console}
     */
    serverBaseUrl: string;
    /** The identifier of the realm used to authenticate the user. */
    realm: string;
    /** The identifier of the client used to authenticate the user. */
    clientId: string;
    /** The base URL of the resources. */
    resourceUrl: string;
    /** The source URL for the logo image. */
    logo: string;
    /** The URL to be followed when the logo is clicked. */
    logoUrl: string;
    /** Whether dark mode is enabled for the realm. */
    darkMode: boolean;
    /** The scopes to be requested when sending authorization requests*/
    scope?: string;

    /** The URL to the root of the account console. */
    baseUrl: string;
    /** The locale of the user */
    locale: string;
    /** Name of the referrer application in the back link */
    referrerName?: string;
    /** UR to the referrer application in the back link */
    referrerUrl?: string;
    /** Feature flags */
    features: {
        isRegistrationEmailAsUsername: boolean;
        isEditUserNameAllowed: boolean;
        isLinkedAccountsEnabled: boolean;
        isMyResourcesEnabled: boolean;
        deleteAccountAllowed: boolean;
        updateEmailFeatureEnabled: boolean;
        updateEmailActionEnabled: boolean;
        isViewApplicationsEnabled: boolean;
        isViewGroupsEnabled: boolean;
        isViewOrganizationsEnabled: boolean;
        isOid4VciEnabled: boolean;
    };
};

assert<Equals<Environment, Environment_target>>;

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

let kcContext_global: KcContextLike | undefined = undefined;

export function createGetKcContext<KcContext extends KcContextLike>() {
    function getKcContext(): { kcContext: KcContext } {
        if (kcContext_global === undefined) {
            throw new Error("getKcContext can only be called once KcAccountUi has been loaded");
        }

        assert<Equals<typeof kcContext_global, KcContextLike>>;
        assert(is<KcContext>(kcContext_global));

        return { kcContext: kcContext_global };
    }

    return { getKcContext };
}

type LazyExoticComponentLike = {
    _result: unknown;
};

export type KcAccountUiLoaderProps = {
    kcContext: KcContextLike;
    KcAccountUi: LazyExoticComponentLike;
    loadingFallback?: ReactElement<any, any>;
};

export function KcAccountUiLoader(props: KcAccountUiLoaderProps) {
    const { kcContext, KcAccountUi, loadingFallback } = props;

    assert(is<LazyExoticComponent<() => ReactElement<any, any> | null>>(KcAccountUi));

    useMemo(() => {
        try {
            init({
                kcContext
            });
        } catch (error) {
            // NOTE: The error can be "swallowed" by React
            setTimeout(() => {
                throw error;
            }, 0);
        }
    }, []);

    return (
        <Suspense fallback={loadingFallback}>
            {(() => {
                const node = <KcAccountUi />;

                if (node === null) {
                    return loadingFallback;
                }

                return node;
            })()}
        </Suspense>
    );
}

let previousRunParamsFingerprint: string | undefined = undefined;

function init(params: { kcContext: KcContextLike }) {
    exit_condition: {
        const paramsFingerprint = JSON.stringify(params);

        if (previousRunParamsFingerprint === undefined) {
            previousRunParamsFingerprint = paramsFingerprint;
            break exit_condition;
        }

        if (paramsFingerprint !== previousRunParamsFingerprint) {
            window.location.reload();
            return;
        }

        return;
    }

    const { kcContext } = params;

    kcContext_global = kcContext;

    //logValidationResult(kcContext);

    const referrerUrl = readQueryParamOrRestoreFromSessionStorage({
        name: "referrer_uri"
    });
    // NOTE: Only to remove from the URL.
    readQueryParamOrRestoreFromSessionStorage({ name: "referrer" });

    const isKeycloak26_7OrNewer = kcContext.isViewApplicationsEnabled !== undefined;

    const environment = {
        serverBaseUrl: kcContext.serverBaseUrl,
        authUrl: kcContext.authUrl,
        authServerUrl: kcContext.authServerUrl,
        realm: kcContext.realm.name,
        clientId: kcContext.clientId,
        resourceUrl: kcContext.resourceUrl,
        logo: "",
        logoUrl: referrerUrl === undefined ? "/" : referrerUrl.replace("_hash_", "#"),
        darkMode: kcContext.darkMode,
        scope: kcContext.scope ?? "",
        baseUrl: `${kcContext.baseUrl.scheme}:${kcContext.baseUrl.rawSchemeSpecificPart}`,
        locale: kcContext.locale,
        referrerName:
            valueOrSessionStoragePersistedValue({
                key: "referrerName",
                value: kcContext.referrerName
            }) ?? "",
        referrerUrl: referrerUrl ?? "",
        features: {
            isRegistrationEmailAsUsername: kcContext.realm.registrationEmailAsUsername,
            isEditUserNameAllowed: kcContext.realm.editUsernameAllowed,
            isInternationalizationEnabled: kcContext.realm.isInternationalizationEnabled,
            isLinkedAccountsEnabled: kcContext.isLinkedAccountsEnabled,
            isMyResourcesEnabled:
                kcContext.realm.userManagedAccessAllowed && kcContext.isAuthorizationEnabled,
            deleteAccountAllowed: kcContext.deleteAccountAllowed,
            updateEmailFeatureEnabled: kcContext.updateEmailFeatureEnabled,
            updateEmailActionEnabled: kcContext.updateEmailActionEnabled,
            // NOTE: Before Keycloak 26.7 the page was always displayed.
            isViewApplicationsEnabled: kcContext.isViewApplicationsEnabled ?? true,
            isViewGroupsEnabled: kcContext.isViewGroupsEnabled,
            // NOTE: The endpoints that the page uses were introduced in Keycloak 26.7.
            isOid4VciEnabled: isKeycloak26_7OrNewer && kcContext.isOid4VciEnabled,
            isViewOrganizationsEnabled: kcContext.isViewOrganizationsEnabled
        }
    };

    assert<typeof environment extends Environment ? true : false>();

    {
        const undefinedKeys = Object.entries(environment)
            .filter(([key]) => key !== "features")
            .filter(([, value]) => value === undefined)
            .map(([key]) => key);

        if (undefinedKeys.length > 0) {
            console.error("Need KcContext polyfill for ", undefinedKeys.join(", "));
        }
    }

    {
        const undefinedKeys = Object.entries(environment.features)
            .filter(([, value]) => value === undefined)
            .map(([key]) => key);

        if (undefinedKeys.length > 0) {
            console.error("Need KcContext polyfill for features", undefinedKeys.join(", "));
        }
    }

    {
        const script = document.createElement("script");
        script.id = "environment";
        script.type = "application/json";
        script.textContent = JSON.stringify(environment, null, 1);

        document.body.appendChild(script);
    }
}

function readQueryParamOrRestoreFromSessionStorage(params: { name: string }): string | undefined {
    const { name } = params;

    const url = new URL(window.location.href);

    const value = url.searchParams.get(name);

    const PREFIX = "keycloakify:";

    if (value !== null) {
        sessionStorage.setItem(`${PREFIX}${name}`, value);
        url.searchParams.delete(name);
        window.history.replaceState({}, "", url.toString());
        return value;
    }

    return sessionStorage.getItem(`${PREFIX}${name}`) ?? undefined;
}

function valueOrSessionStoragePersistedValue(params: {
    key: string;
    value: string | undefined;
}): string | undefined {
    const { key, value } = params;

    if (value !== undefined) {
        sessionStorage.setItem(key, value);
        return value;
    } else {
        return sessionStorage.getItem(key) ?? undefined;
    }
}
