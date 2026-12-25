import { jsx as _jsx } from "react/jsx-runtime";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Suspense, useMemo } from "react";
import { assert, is } from "tsafe/assert";
assert;
let kcContext_global = undefined;
export function createGetKcContext() {
    function getKcContext() {
        if (kcContext_global === undefined) {
            throw new Error("getKcContext can only be called once KcAccountUi has been loaded");
        }
        assert;
        assert(is(kcContext_global));
        return { kcContext: kcContext_global };
    }
    return { getKcContext };
}
export function KcAccountUiLoader(props) {
    const { kcContext, KcAccountUi, loadingFallback } = props;
    assert(is(KcAccountUi));
    useMemo(() => {
        try {
            init({
                kcContext
            });
        }
        catch (error) {
            // NOTE: The error can be "swallowed" by React
            setTimeout(() => {
                throw error;
            }, 0);
        }
    }, []);
    return (_jsx(Suspense, { fallback: loadingFallback, children: (() => {
            const node = _jsx(KcAccountUi, {});
            if (node === null) {
                return loadingFallback;
            }
            return node;
        })() }));
}
let previousRunParamsFingerprint = undefined;
function init(params) {
    var _a, _b, _c;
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
        scope: (_a = kcContext.scope) !== null && _a !== void 0 ? _a : "",
        baseUrl: `${kcContext.baseUrl.scheme}:${kcContext.baseUrl.rawSchemeSpecificPart}`,
        locale: kcContext.locale,
        referrerName: (_b = valueOrSessionStoragePersistedValue({
            key: "referrerName",
            value: kcContext.referrerName
        })) !== null && _b !== void 0 ? _b : "",
        referrerUrl: referrerUrl !== null && referrerUrl !== void 0 ? referrerUrl : "",
        features: {
            isRegistrationEmailAsUsername: kcContext.realm.registrationEmailAsUsername,
            isEditUserNameAllowed: kcContext.realm.editUsernameAllowed,
            isInternationalizationEnabled: kcContext.realm.isInternationalizationEnabled,
            isLinkedAccountsEnabled: kcContext.isLinkedAccountsEnabled,
            isMyResourcesEnabled: kcContext.realm.userManagedAccessAllowed && kcContext.isAuthorizationEnabled,
            deleteAccountAllowed: kcContext.deleteAccountAllowed,
            updateEmailFeatureEnabled: kcContext.updateEmailFeatureEnabled,
            updateEmailActionEnabled: kcContext.updateEmailActionEnabled,
            // NOTE: Before Keycloak 26.7 the page was always displayed.
            isViewApplicationsEnabled: (_c = kcContext.isViewApplicationsEnabled) !== null && _c !== void 0 ? _c : true,
            isViewGroupsEnabled: kcContext.isViewGroupsEnabled,
            // NOTE: The endpoints that the page uses were introduced in Keycloak 26.7.
            isOid4VciEnabled: isKeycloak26_7OrNewer && kcContext.isOid4VciEnabled,
            isViewOrganizationsEnabled: kcContext.isViewOrganizationsEnabled
        }
    };
    assert();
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
function readQueryParamOrRestoreFromSessionStorage(params) {
    var _a;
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
    return (_a = sessionStorage.getItem(`${PREFIX}${name}`)) !== null && _a !== void 0 ? _a : undefined;
}
function valueOrSessionStoragePersistedValue(params) {
    var _a;
    const { key, value } = params;
    if (value !== undefined) {
        sessionStorage.setItem(key, value);
        return value;
    }
    else {
        return (_a = sessionStorage.getItem(key)) !== null && _a !== void 0 ? _a : undefined;
    }
}
//# sourceMappingURL=KcAccountUiLoader.js.map