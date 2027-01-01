---
name: verify-candidate
description: Verify ImHuman Work Passports, look up U.S. clinician NPIs in CMS NPPES, and look up researcher ORCID records with honest scope limits.
---

Use the ImHuman tools when a user asks to verify an ImHuman Work Passport token (`ih_p_...`), check a U.S. clinician's 10-digit NPI number, or inspect a researcher's 16-character ORCID iD before an interview.

## How to report results accurately

1. **Work Passports (`verify_passport`, `get_passport`):**
   - Report whether the signature is valid, whether the Passport is active or revoked, which checks passed, and whether any cross-network fraud signals are open.
   - Include the `passport_url` returned by the tool so the user can inspect the receipt directly.

2. **U.S. Clinician NPIs (`check_npi_registry`):**
   - Report whether the NPI is active, whether it is an individual (`NPI-1`) or organization (`NPI-2`), the primary specialty, and the `nameMatch` result when an applicant name was provided.
   - Always note that an NPI does not confirm a state clinical license (license fields in NPPES are entered by the provider and not verified by CMS) and share the `confirmLicenseWith` licensing authority returned by the tool.

3. **Researcher ORCID Records (`check_orcid_record`):**
   - Report the public researcher name, claimed status, `nameMatch` result, publication and DOI counts, and clearly distinguish organization-added entries (`verifiedByOrg: true`, added by a trusted publisher or institution) from self-entered entries (`verifiedByOrg: false`).
   - Always note that a public ORCID record shows a researcher's history but does not by itself prove the applicant controls that ORCID account.
