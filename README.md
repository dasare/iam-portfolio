# IAM Implementation Portfolio

**Name:** Daniel Asare  
**LinkedIn:** [linkedin.com/in/danielaasare](https://www.linkedin.com/in/danielaasare/)  
**GitHub:** [github.com/dasare](https://github.com/dasare)  
**Target Roles:** IAM Analyst, Access Management Analyst, SSO / Federation Support, Technical Support Engineer

---

## What This Portfolio Shows

I am building a hands-on Identity and Access Management (IAM) lab environment from scratch covering two tracks: **Customer Identity and Federation (CIAM)** using Auth0 against live third-party applications and APIs, and **Identity Governance and Administration (IGA)** using midPoint, SimplifyHR, and OpenLDAP in Docker.

This repository documents the real configurations, redacted protocol traces, screenshots, and architectural decisions for every capability I have built so far. All **4 of 4 CIAM & Federation capabilities** are complete, and the **IGA Lifecycle & Governance track** is underway (**1 of 7 completed**).

---

## Lab Environment

| Component | Purpose | Enterprise Equivalent |
| :--- | :--- | :--- |
| **Auth0** | Access management & CIAM: SAML 2.0, OIDC, OAuth 2.0, Post-Login Actions | Okta, Microsoft Entra ID / External ID, Ping Identity |
| **Salesforce / Grafana Cloud / GitHub API** | Live third-party Service Providers, Relying Parties, and REST APIs | Enterprise SaaS apps, internal portals, API ecosystems |
| **midPoint** *(IGA track in progress)* | IGA platform: identity lifecycle, provisioning, RBAC, access certification | SailPoint Identity Security Cloud, Saviynt |
| **SimplifyHR & OpenLDAP** *(IGA track in progress)* | Simulated HR source of truth & target LDAP directory | Workday / SuccessFactors & Active Directory |

---

## Capabilities Built

### ✅ Access Management & Federation (CIAM: 4 / 4 Completed)
- ✅ [SAML 2.0: Enterprise SSO (Auth0 -> Salesforce)](#saml-20-enterprise-sso)
- ✅ [OIDC: Single Sign-On to a Real Application (Auth0 -> Grafana Cloud)](#oidc-single-sign-on-to-a-real-application)
- ✅ [OAuth 2.0: Delegated Access to a Real API (GitHub API)](#oauth-20-delegated-access-to-a-real-api)
- ✅ [Consent, Custom Claims, and the JWT (Auth0 Actions)](#consent-custom-claims-and-the-jwt)

### 🚧 Identity Governance & Administration (IGA: 1 / 7 Completed)
- ✅ [HR-Driven Identity Onboarding (Joiner)](#hr-driven-identity-onboarding-joiner)
- [View remaining midPoint + SimplifyHR + OpenLDAP roadmap](#identity-governance-iga-roadmap)

---

## SAML 2.0: Enterprise SSO

**The capability:** Simulated a university identity provider federating users into a client LMS site using SAML 2.0. Users sign in once at the IdP without sharing their password with the application, and the service provider verifies their identity through signed XML assertions.

**What I built:**
Set up Auth0 as the Identity Provider (IdP) and Salesforce Developer Edition as the Service Provider (SP). Uploaded Auth0's IdP metadata XML and X.509 certificate into Salesforce, added Salesforce's ACS callback URL to Auth0 with HTTP POST binding, and linked a test user's immutable Auth0 `user_id` to their Salesforce `Federation ID`. Tested SP-initiated login end-to-end and captured both the `AuthnRequest` and signed `SAMLResponse` in SAML-tracer.

**The key concept I understood:**
Trust in SAML comes from the signed XML assertion and the X.509 certificate exchanged during setup, not a direct server-to-server check. The user's browser carries the signed assertion via HTTP POST to the SP's ACS URL, and matching an immutable `user_id` (`NameID`) to `Federation ID` prevents duplicate accounts if a user's email ever changes.

**Screenshots:**
![SAML login into Salesforce via Auth0](screenshots/saml-login.png)
![Decoded and annotated SAML assertion in SAML-tracer](screenshots/saml-assertion.png)

**Artifacts:**
- [Redacted SAML 2.0 Response & Assertion XML](artifacts/saml-assertion-redacted.xml)

**Enterprise equivalent:**
Enterprise SAML 2.0 SSO between Microsoft Entra ID, AD FS, or Okta (IdP) and corporate SaaS applications such as Salesforce, Workday, or enterprise LMS platforms (SP).

---

## OIDC: Single Sign-On to a Real Application

**The capability:** Federating a user into a modern third-party web application using OpenID Connect (OIDC) so the user signs in at the identity provider without ever sharing a password with the app.

**What I built:**
Configured Auth0 as the OpenID Provider (OP) and Grafana Cloud as the Relying Party (RP) using the Authorization Code flow with PKCE. Registered Grafana's callback URL in Auth0, wired Auth0's OIDC endpoints (`/authorize`, `/oauth/token`, `/userinfo` from `/.well-known/openid-configuration`) into Grafana Generic OAuth with `openid profile email` scopes, verified end-to-end login as an Auth0 test user, and decoded the signed `RS256` ID Token (JWT) on `jwt.io` to inspect its header and `iss`, `aud`, and `sub` claims.

**The key concept I understood:**
OIDC is about authentication (who the user is) using lightweight JSON Web Tokens instead of SAML's XML files and manual certificates. With Authorization Code + PKCE, the browser only ever sees a one-time authorization code while the app exchanges that code, its client secret, and the `code_verifier` privately server-to-server for the signed ID token.

**Screenshots:**
![Login via Auth0 on Grafana Cloud](screenshots/oidc-login.png)
![Decoded and annotated OIDC ID token claims on jwt.io](screenshots/oidc-token.png)

**Artifacts:**
- OIDC Discovery endpoint used: `https://<auth0-tenant>/.well-known/openid-configuration` (`/authorize`, `/oauth/token`, `/userinfo`)
- Scopes requested: `openid profile email` | Flow: Authorization Code + PKCE

**Enterprise equivalent:**
Modern SSO using Okta, Microsoft Entra ID, or Auth0 as the OpenID Provider for web, mobile, and SaaS applications.

---

## OAuth 2.0: Delegated Access to a Real API

**The capability:** Granting a third-party application limited, revocable permission to call a real API on a user's behalf without sharing the user's password.

**What I built:**
Registered an OAuth 2.0 application (`SimplifyIAM OAuth Lab`) on GitHub, ran the Authorization Code flow requesting only the `read:user` scope, captured the GitHub consent screen, and exchanged the one-time code + client secret server-to-server for a scoped `access_token`. Verified the token could read my GitHub profile (`GET /user` -> `200 OK`), proved the scope boundary by requesting private repositories (`GET /user/repos?visibility=private` -> 0 returned without `repo` scope), then revoked the app in GitHub Settings and confirmed immediate `401 Unauthorized` denial.

**The key concept I understood:**
OAuth 2.0 is about authorization (what an app is allowed to touch), not authentication (who you are). Scopes act as a real security boundary so a token only unlocks what the user explicitly consented to, and the resource owner can revoke access instantly without changing their password.

**Screenshots:**
![GitHub OAuth consent screen requesting read:user scope](screenshots/oauth-consent.png)
![OAuth scope enforcement and post-revocation 401 proof](screenshots/oauth-scope.png)

**Artifacts:**
- Authorization endpoint: `https://github.com/login/oauth/authorize` (`scope=read:user`)
- Token exchange endpoint: `https://github.com/login/oauth/access_token`
- API calls tested: `GET /user` (allowed), `GET /user/repos?visibility=private` (blocked by scope), `GET /user` post-revoke (`401 Unauthorized`)

**Enterprise equivalent:**
Delegated API authorization behind third-party integrations, SaaS connectors, and OAuth app consent grants across GitHub, Microsoft Entra ID, Okta, and Google.

---

## Consent, Custom Claims, and the JWT

**The capability:** Controlling which user attributes and consent flags reach an application inside an OIDC ID Token (JWT), separating user-editable profile preferences from admin-controlled authorization data, and keeping GDPR audit fields out of tokens.

**What I built:**
Configured `user_metadata` (user-editable preferences: `preferred_theme`, `favorite_team`) and `app_metadata` (admin-controlled access and compliance fields: `role`, `terms_accepted`, `terms_version`, `marketing_consent`, `consent_audit_id`) on an Auth0 lab user. Wrote and deployed an Auth0 Post-Login Action (`artifacts/auth0-login-action.js`) that explicitly injects only namespaced authorization and terms flags (`https://simplifyiam.lab/role`, `https://simplifyiam.lab/terms_accepted`, `https://simplifyiam.lab/terms_version`) into the OIDC ID Token while intentionally excluding GDPR audit data and `user_metadata`. Verified the live signed `RS256` JWT via OIDC Debugger.

**The key concept I understood:**
Nothing from an Auth0 user profile reaches the JWT unless you explicitly put it there with an Action, and custom claims require a URI namespace so they never collide with standard OIDC claims. Authorization and consent flags must live in `app_metadata` (not user-editable `user_metadata`) to prevent privilege escalation, and because JWT payloads are Base64-encoded rather than encrypted, audit-only and privacy-sensitive fields should stay in the identity provider profile instead of bloating or leaking through tokens.

**Screenshots:**
![Custom claims in the decoded and redacted OIDC ID token](screenshots/jwt-custom-claim.png)

**Artifacts:**
- [Auth0 Post-Login Action Script](artifacts/auth0-login-action.js)

**Enterprise equivalent:**
Token customization, claim transformation, and consent governance in CIAM platforms such as Auth0, Okta Customer Identity Cloud, Ping Identity, and Microsoft Entra External ID.

---

## HR-Driven Identity Onboarding (Joiner)

**The capability:** Automatically creating enterprise user identities in an IGA platform directly from an HR source of truth, with zero manual account creation and duplicate prevention built in.

**What I built:**
Connected midPoint (IGA) to SimplifyHR (`hr.csv`) using the Polygon CSV Connector (`empid` as the unique immutable identifier, `;` as the multivalue delimiter so hyphenated cost centers like `FIN-002` stay intact). Configured strong inbound mappings for `employeeNumber`, `givenName`, `familyName`, `organizationalUnit`, and `costCenter`, plus Groovy expression scripts using `$projection/attributes/ri:lastname` and `basic.norm()` to automatically generate normalized usernames (`sophie.muller`, `cole.palmer`), company emails (`@simplifyiam.com`), and full names. Built an `employeeNumber` correlation rule and configured synchronization reactions (`unmatched -> addFocus`, `unlinked -> link`, `linked -> synchronize`), moved the resource from `Proposed (simulation)` to `Active (production)`, and executed an Import task that automatically onboarded all 7 HR employees with full audit logging.

**The key concept I understood:**
HR is the authoritative source of truth: midPoint reads from HR and never writes back. Correlating on an immutable `employeeNumber` prevents duplicate identities across repeated imports and links pre-existing accounts safely (`unlinked -> link`). Putting new resources in `Proposed (simulation)` mode first lets engineers validate mappings before flipping to `Active (production)`.

**Screenshots:**
![Identities automatically imported into midPoint from SimplifyHR](screenshots/joiner-midpoint-users.png)
![midPoint Audit Log Viewer showing automatic Import user creation](screenshots/joiner-audit-log.png)

**Artifacts:**
- [SimplifyHR Resource XML Configuration](artifacts/simplifyhr-resource.xml)
- [Inbound Groovy Username, Email & Full Name Mappings](artifacts/inbound-username-email-mapping.groovy)

**Enterprise equivalent:**
Workday, ADP, or SAP SuccessFactors HRIS connectors feeding SailPoint Identity Security Cloud, Saviynt, or Microsoft Entra ID Inbound Provisioning.

---

## Identity Governance (IGA) Roadmap

The local Docker IGA stack (**SimplifyHR -> midPoint -> OpenLDAP**) is running and the 7 capabilities are being built and documented here:

| # | Capability | Stack | Status |
| :--- | :--- | :--- | :--- |
| 1 | [HR-Driven Identity Onboarding (Joiner)](#hr-driven-identity-onboarding-joiner) | SimplifyHR (`hr.csv`) -> midPoint (inbound mappings + correlation) | ✅ Completed |
| 2 | Provisioning to a Target Directory | midPoint -> OpenLDAP (`ou=people`, DN routing) | Next up |
| 3 | The Joiner & Leaver Lifecycle | HR termination -> disable & move to `ou=inactive` (preserve audit trail) | Planned |
| 4 | Role-Based Access Control (RBAC) | Strong-strength auto-assigned department roles vs. requestable roles | Planned |
| 5 | The Mover Process | Department transfer role delta + stale manual access detection | Planned |
| 6 | Access Request & Approval Workflow | Self-service catalog request + human approval audit trail | Planned |
| 7 | Access Certification & Governance Loop | Periodic access review campaign + automated revocation remediation | Planned |
