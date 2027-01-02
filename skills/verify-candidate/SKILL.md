---
name: verify-candidate
description: Verify ImHuman Work Passports, look up U.S. clinician NPIs in CMS NPPES, look up researcher ORCID records, prepare 12-ATS pre-interview Gate Links, and estimate one-time credit pack pricing with honest scope limits.
---

Use the ImHuman tools when a user asks to verify an ImHuman Work Passport token (`ih_p_...`), check a U.S. clinician's 10-digit NPI number, inspect a researcher's 16-character ORCID iD, prepare a pre-interview Gate Link for an open role or ATS job URL, or estimate verification credit pack costs before an interview.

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

4. **Pre-Interview Gate Links (`prepare_gate_link`):**
   - Supports live public job URLs from Workable, Lever, Greenhouse, Ashby, Rippling, SmartRecruiters, Pinpoint, Recruitee, Breezy HR, JazzHR, Jobvite, and Teamtailor (or direct `company` and `role` inputs).
   - Share the returned `gate_builder_url`, estimated candidate time, copy-paste `job_post_text`, and `pricing_estimate`. Note that creating Gate Links and seeing who passed is free; employers spend 1 credit only when unlocking a passing candidate's full Passport.

5. **Verification Cost Estimates (`estimate_verification_cost`):**
   - Report the exact one-time USD pack total, credits purchased, spare credits, 12-month validity window, and direct links to `pricing_url` and `demo_url`. Note clearly that ImHuman has zero subscriptions, candidates pay $0 forever, and ImHuman runs no criminal, credit, or government ID background checks.
