/**
 * Auth0 Post-Login Action: Add Custom Claims to ID Token
 * Trigger: Login / Post Login
 *
 * Purpose:
 * - Explicitly inject trusted authorization and consent flags from app_metadata
 *   into the OIDC ID Token using a custom URI namespace (required by Auth0 to
 *   avoid collisions with standard OIDC claims).
 * - Intentionally keep GDPR audit-only fields (consent_audit_id, marketing_consent)
 *   and user-editable preferences (user_metadata) OUT of the JWT to protect
 *   privacy and avoid token bloat.
 */
exports.onExecutePostLogin = async (event, api) => {
  const namespace = 'https://simplifyiam.lab';
  const appMeta = event.user.app_metadata || {};

  if (appMeta.role) {
    api.idToken.setCustomClaim(`${namespace}/role`, appMeta.role);
  }

  if (typeof appMeta.terms_accepted === 'boolean') {
    api.idToken.setCustomClaim(`${namespace}/terms_accepted`, appMeta.terms_accepted);
  }

  if (appMeta.terms_version) {
    api.idToken.setCustomClaim(`${namespace}/terms_version`, appMeta.terms_version);
  }

  // Intentionally NOT adding marketing_consent, consent_audit_id, or user_metadata
  // to the JWT: keep GDPR audit data in Auth0 and keep the token lean.
};
