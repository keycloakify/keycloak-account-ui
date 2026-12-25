import { SessionExpiredPage } from "../../shared/SessionExpiredPage";
import { environment } from "../environment";

export default function SessionExpired() {
    const searchParams = new URLSearchParams(location.search);

    // NOTE: Anyone can forge a link to this page, its parameters can't be trusted.
    const returnToUrl = searchParams.get("returnToUrl") ?? "";
    const language = searchParams.get("language") ?? "";

    // All the URLs of the Account Console start with this one.
    const consoleUrl = `${location.origin}${new URL(environment.baseUrl).pathname}`;

    return (
        <SessionExpiredPage
            returnToUrl={returnToUrl.startsWith(consoleUrl) ? returnToUrl : consoleUrl}
            language={/^[a-zA-Z]{2,3}(-[a-zA-Z0-9]+)*$/.test(language) ? language : "en"}
        />
    );
}
