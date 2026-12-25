import "@patternfly/patternfly/patternfly-addons.css";
import "@patternfly/react-core/dist/styles/base.css";

import { useReducer, useEffect, lazy } from "react";
import { startColorSchemeManagement } from "./colorScheme";
import { KeycloakProvider } from "../shared/keycloak-ui-shared";
import { environment } from "./environment";
import { i18n } from "./i18n/i18n";
import { Root } from "./root/Root";
import { SessionExpirationWarningOverlay } from "../shared/SessionExpirationWarningOverlay";

const SessionExpired = lazy(() => import("./session-expired/SessionExpired"));

// NOTE: Not one of the routes of <Root />, it must be accessible when the user is logged out.
const sessionExpiredPathname = `${new URL(environment.baseUrl).pathname}session-expired`;

document.title = "Account Management";

const prI18nInitialized = i18n.init();
startColorSchemeManagement();

export default function KcAccountUi() {
    const [isI18nInitialized, setI18nInitialized] = useReducer(() => true, false);

    useEffect(() => {
        prI18nInitialized.then(() => setI18nInitialized());
    }, []);

    if (!isI18nInitialized) {
        return null;
    }

    if (location.pathname === sessionExpiredPathname) {
        return <SessionExpired />;
    }

    return (
        <KeycloakProvider environment={environment}>
            <Root />
            <SessionExpirationWarningOverlay
                warnUserSecondsBeforeAutoLogout={45}
                autoLogout_returnToUrl={() => {
                    const url = new URL(sessionExpiredPathname, location.href);

                    url.search = new URLSearchParams({
                        returnToUrl: location.href,
                        language: i18n.language
                    }).toString();

                    return url.href;
                }}
            />
        </KeycloakProvider>
    );
}
