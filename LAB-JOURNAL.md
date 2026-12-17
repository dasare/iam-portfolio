# Lab Journal

<!--
Keep a short journal entry for each module while the work is fresh. This is for
YOU, it is where you record what you did, what broke, and what you learned. It
also becomes the raw material for your README use-case sections and your resume.

Answer the journal questions from each module's lesson here. Do not worry about
polish, this is a working document.
-->

## Module 1: Fundamentals and Foundations

- What is the difference between IGA and Access Management?
  [Your answer]
- Why is HR the source of truth and not the IGA platform?
  [Your answer]
- One thing that surprised me:
  [Your answer]

## Module 2: IGA, Joiner and Leaver

- What did disabling the Delete capability protect me from?
  [Your answer]
- Which mappings used Groovy, and what did each do?
  [Your answer]
- After reconciliation, identities existed in midPoint but the directory was empty. Why?
  [Your answer]
- What broke for me, and how I fixed it:
  [Your answer]

## Module 3: IGA, Mover and RBAC

- What is the difference between an auto-assigned role and a manually requested role?
  [Your answer]
- Why does mapping strength "strong" matter for the mover?
  [Your answer]
- What is access certification and when is it triggered?
  [Your answer]

## Module 4: CIAM and Federation

- What is the difference between OIDC and OAuth?
  OIDC is about authentication (logging in and proving WHO the user is using an ID Token / JWT, like signing into Grafana Cloud with Auth0). OAuth 2.0 is about delegated authorization (controlling WHAT an app is allowed to touch on your behalf using a scoped Access Token, like letting an app read my GitHub profile via `read:user` while blocking private repos).
- Where is SAML still used, and why?
  SAML 2.0 is still widely used across enterprise SaaS, healthcare, higher education, and government (such as university IdPs federating into LMS platforms like EthosCE or Salesforce). It remains the standard there because legacy and enterprise identity providers (AD FS, Entra ID, Shibboleth, Okta) already rely on signed XML assertions and X.509 certificate trust without needing direct server-to-server token exchanges.
- What did I see when I decoded the token or the assertion?
  In SAML-tracer, I saw the signed XML `SAMLResponse` carrying the immutable Auth0 `user_id` inside `<saml:NameID>` mapped to Salesforce `Federation ID`. In the OIDC JWTs, I saw the `RS256` header, standard claims (`iss`, `aud`, `sub`), and after deploying my Auth0 Post-Login Action, the three namespaced custom claims (`https://simplifyiam.lab/role`, `terms_accepted`, `terms_version`) from `app_metadata`, while confirming that `consent_audit_id`, `marketing_consent`, and `user_metadata` stayed out of the token.

## Module 5: Career

- One resume bullet I am proud of:
  [Your answer]
- The use case I can explain most confidently in an interview:
  [Your answer]
