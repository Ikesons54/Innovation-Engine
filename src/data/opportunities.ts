import type { Opportunity } from '../types';

/**
 * Opportunity Library — checked 27 Dec 2026.
 * verifiedFacts are sourced + dated. problem / economicBuyer / validationFirstStep /
 * hypothesis are FWXplus hypotheses to validate, NOT verified facts.
 * No market-size or willingness-to-pay numbers are claimed: none were verified.
 */
export const OPPORTUNITIES: Opportunity[] = [
  {
    id: 'uae-e-invoicing-smes',
    title: 'UAE e-invoicing readiness for SMEs',
    market: 'UAE',
    problem:
      'Hypothesis: SMEs below the AED 50m revenue band must select an Accredited Service Provider and change invoicing workflows before a fixed deadline, but may not know their scope, data gaps, or provider fit.',
    whyNow:
      'Verified deadline pressure: appointment by 31 March 2027 and implementation by 1 July 2027 for persons below AED 50m revenue, with published penalties for non-implementation.',
    economicBuyer: 'Hypothesis: owner, finance manager, or external accountant of a UAE SME issuing B2B/B2G invoices.',
    validationFirstStep:
      'Interview 10 UAE SMEs/accountants; ask who owns ASP selection, what invoicing system they use, and whether they would pay for a readiness check before signing with a provider. Do not build ASP functionality.',
    hypothesis:
      'A paid readiness/audit layer (scope check, customer/supplier data cleanup, provider shortlist) is valuable even though ASPs provide the regulated transmission service.',
    verifiedFacts: [
      {
        claim:
          'Persons with annual revenue below AED 50,000,000 must appoint an Accredited Service Provider by 31 March 2027 and implement electronic invoicing by 1 July 2027.',
        sourceName: 'UAE Ministry of Finance, UAE Electronic Invoicing Guidelines v2.1',
        sourceDate: '25 November 2026',
        url: 'https://mof.gov.ae/wp-content/uploads/2026/10/UAE-Electronic-Invoicing-Guidelines_En.pdf',
      },
      {
        claim:
          'Failure to implement electronic invoicing, including failure to appoint an Accredited Service Provider, carries AED 5,000 for the first instance and AED 5,000 per month of continued non-compliance, capped at AED 50,000 within 12 consecutive months.',
        sourceName: 'UAE Cabinet Decision No. 173 of 2026, via Ministry of Finance',
        sourceDate: '2026',
        url: 'https://mof.gov.ae/wp-content/uploads/2026/10/Cabinet-Decision-No.-173-of-2026-On-the-Violations-and-Administrative-Penalties-Resulting-from-Violation-of-the-Legislation-Regulating-the-Electronic-Invoicing-System_En.pdf',
      },
    ],
  },
  {
    id: 'ghana-tenancy-rent-records',
    title: 'Ghana tenancy and rent-card records for landlords/hostels',
    market: 'Ghana',
    problem:
      'Hypothesis: landlords, property managers, and hostel operators need a reliable system for tenancy agreements, rent cards, payment history, and registration evidence as enforcement tightens.',
    whyNow:
      'Verified enforcement shift in 2026: rent-card evidence required for Rent Control services from 17 August 2026, regularisation directed by 30 November 2026. Uptake after the deadline was not verified.',
    economicBuyer: 'Hypothesis: landlord with multiple units, property-management firm, or student-hostel operator.',
    validationFirstStep:
      'Interview 10 multi-unit landlords/hostel operators; ask whether they regularised records, what evidence they hold, and whether they would pay per unit for compliant records and reminders.',
    hypothesis:
      'A per-unit tenancy register that produces rent-card/payment records and registration reminders is valuable; it must complement, not claim to replace, the official Rent Control process.',
    verifiedFacts: [
      {
        claim:
          "Ghana's Rent Control Department directed landlords/property owners to regularise tenancy and property records by 30 November 2026 and to issue prescribed rent cards from 17 August 2026; failure could lead to administrative-service applications being deferred or rejected.",
        sourceName: 'Ghanaian Times, reporting Rent Control Department statement',
        sourceDate: '12 August 2026',
        url: 'https://ghanaiantimes.com.gh/rent-control-sets-nov-30-deadline-for-landlords/amp/',
      },
      {
        claim:
          'Section 20(1) of the Rent Act, 1963 (Act 220) requires rent cards within seven days for monthly or shorter tenancies, and Section 4 of PNDCL 138 requires residential landlords to register lease/tenancy agreements within 14 days.',
        sourceName: 'Ghanaian Times, reporting Rent Control Department statement',
        sourceDate: '12 August 2026',
        url: 'https://ghanaiantimes.com.gh/rent-control-sets-nov-30-deadline-for-landlords/amp/',
      },
    ],
  },
  {
    id: 'ghana-momo-merchant-reconciliation',
    title: 'Ghana MoMo merchant reconciliation',
    market: 'Ghana',
    problem:
      'Hypothesis: merchants accepting mobile money across wallets struggle to match payments to orders/invoices, detect exceptions, and close daily records without screenshots and manual checks.',
    whyNow:
      'Verified scale and growth in mobile-money use in 2025, plus repeal of the Electronic Transfer Levy in April 2025. The size of merchant-payment pain itself is not verified.',
    economicBuyer:
      'Hypothesis: owner/operations manager of a Ghanaian retailer, distributor, school, clinic, or service business taking frequent MoMo payments.',
    validationFirstStep:
      'Shadow reconciliation for 5 merchants for one week; count unmatched payments, staff time, and disputed/screenshot-based confirmations before proposing software.',
    hypothesis:
      'Merchants will pay for automatic payment-to-order matching and exception alerts if manual reconciliation measurably consumes staff time or causes losses.',
    verifiedFacts: [
      {
        claim:
          'Ghana mobile-money transaction value rose 50.8% in 2025 to GH¢4,538,825.51 million, with volume rising 20.0% to 9,703.71 million transactions.',
        sourceName: 'Bank of Ghana, Payment Systems Oversight Annual Report 2025',
        sourceDate: '29 August 2026 (Bank of Ghana listing date)',
        url: 'https://www.bog.gov.gh/wp-content/uploads/2026/08/Payment-Systems-Annual-Report-2025.pdf',
      },
      {
        claim: 'The Electronic Transfer Levy was repealed in April 2025.',
        sourceName: 'Ghana Revenue Authority',
        sourceDate: 'April 2025',
        url: 'https://gra.gov.gh/news/portfolio/electronic-transfer-levy-repealed-in-april-2025/',
      },
    ],
  },
  {
    id: 'uae-sme-tax-compliance',
    title: 'UAE SME corporate-tax and VAT compliance calendar',
    market: 'UAE',
    problem:
      'Hypothesis: small UAE businesses confuse corporate-tax registration, Small Business Relief, VAT thresholds, record-keeping, and filing deadlines, especially when they believe relief means no filing.',
    whyNow:
      'Verified: the FTA publicly emphasised in August 2026 that Small Business Relief does not remove registration, simplified-return, or record obligations.',
    economicBuyer: 'Hypothesis: SME owner/operations manager, or accounting firm serving multiple small clients.',
    validationFirstStep:
      'Test a concierge compliance-calendar offer with 10 newly licensed or small UAE businesses; measure whether owners can correctly state their next corporate-tax and VAT obligations before and after.',
    hypothesis:
      'A threshold-monitoring and deadline product, sold directly or through accountants, reduces missed registrations and filings. This must not be positioned as tax advice.',
    verifiedFacts: [
      {
        claim:
          'Small Business Relief treats an eligible resident person as having no taxable income if revenue does not exceed AED 3 million in the relevant and all previous tax periods, but eligible persons must still register, submit simplified corporate-tax returns, and maintain supporting records.',
        sourceName: 'UAE Federal Tax Authority media centre',
        sourceDate: '3 August 2026',
        url: 'https://tax.gov.ae/en/media.centre/news/fta.confirms.taxable.persons.eligible.for.the.small.business.relief.must.submit.simplified.corporate.tax.returns.within.prescribed.legal.deadline.aspx',
      },
      {
        claim:
          'UAE-resident businesses must register for VAT if taxable supplies and imports exceeded AED 375,000 in the last 12 months or are expected to exceed that threshold in the next 30 days; voluntary registration threshold is AED 187,500.',
        sourceName: 'UAE Federal Tax Authority FAQ',
        sourceDate: 'No publication date shown; checked 27 December 2026',
        url: 'https://tax.gov.ae/en/faq.aspx?keyword=UAE',
      },
      {
        claim: 'Corporate tax is 0% on taxable income up to AED 375,000 and 9% on taxable income above AED 375,000.',
        sourceName: 'UAE Federal Tax Authority, Basic Tax Information Bulletin: Small Business',
        sourceDate: '2026 (V5)',
        url: 'https://tax.gov.ae/datafolder/Files/Pdf/2026/CT_TaxB_ulletin_EN_V5.pdf',
      },
    ],
  },
  {
    id: 'uae-clinic-pharmacy-compliance',
    title: 'UAE clinic and pharmacy licence-renewal tracker',
    market: 'UAE',
    problem:
      'Hypothesis: clinics and pharmacies track facility, professional, commercial, and supporting registrations across different authorities and expiry dates, creating avoidable renewal risk.',
    whyNow:
      'Verified recurring obligation: DHA professional renewal depends on CPD completion, and MOHAP pharmacy-facility renewal requires several current documents/registrations at once.',
    economicBuyer: 'Hypothesis: clinic/pharmacy owner, medical director, HR manager, or compliance officer.',
    validationFirstStep:
      'Interview 8 Dubai clinic/pharmacy operators; ask them to show (redacted) how they track licence and CPD expiry today and what a missed renewal would disrupt.',
    hypothesis:
      'A single expiry/CPD/document tracker with escalation alerts is worth paying for if operators currently rely on spreadsheets or individual memory.',
    verifiedFacts: [
      {
        claim:
          "DHA healthcare facilities renew full-time/part-time professionals' licences; annual CPD targets are 40 points for physicians/dentists, 20 for nurses and pharmacists, and 10 for allied healthcare/TCAM, and a licence cannot be renewed if required CPD is not achieved.",
        sourceName: 'Dubai Health Authority, Manual for Licensing Healthcare Professionals v1.2',
        sourceDate: '8 May 2025',
        url: 'https://www.dha.gov.ae/uploads/052025/Manual%20For%20Licensing%20Healthcare%20Professionals-Final202555984.pdf',
      },
      {
        claim:
          "MOHAP renewal of a community/compounding pharmacy licence requires, among other documents, the pharmacist's valid licence, valid commercial licence, civil-defence certificate, and Tatmeen and Riayati registration copies; published fees are AED 100 application plus AED 7,500 renewal, with 3-working-day completion.",
        sourceName: 'UAE Ministry of Health and Prevention service page',
        sourceDate: 'No publication date shown; checked 27 December 2026',
        url: 'https://mohap.gov.ae/en/w/renewal-of-a-pharmaceutical-facility-license',
      },
    ],
  },
  {
    id: 'ghana-school-fee-collection',
    title: 'Ghana private-school fee collection and pupil matching',
    market: 'Ghana',
    problem:
      'Hypothesis: private schools taking fees by MoMo struggle to match each payment to the correct pupil, issue receipts, chase balances, and prevent payment-number fraud.',
    whyNow:
      'Mobile money is a large and growing payment channel in Ghana (verified below). School-specific demand and willingness to pay are not verified; the workflow description comes from a vendor guide and should be treated as a lead, not evidence.',
    economicBuyer: 'Hypothesis: private-school proprietor, administrator, or bursar.',
    validationFirstStep:
      'Interview 10 private-school bursars/proprietors; quantify unmatched fee payments, arrears follow-up time, and current tools before building. Include schools not already using school-management software.',
    hypothesis:
      'Schools will pay for pupil-linked payment references, automatic receipts, and arrears reminders if bursars confirm matching/arrears work is a recurring cost.',
    verifiedFacts: [
      {
        claim:
          'Ghana mobile-money transaction value rose 50.8% in 2025 to GH¢4,538,825.51 million, with volume rising 20.0% to 9,703.71 million transactions.',
        sourceName: 'Bank of Ghana, Payment Systems Oversight Annual Report 2025',
        sourceDate: '29 August 2026 (Bank of Ghana listing date)',
        url: 'https://www.bog.gov.gh/wp-content/uploads/2026/08/Payment-Systems-Annual-Report-2025.pdf',
      },
      {
        claim:
          'A vendor guide describes three school MoMo collection routes — a school/staff number, a merchant account, and learner-linked online payment — and states merchant-account payments still require references and manual matching to learners.',
        sourceName: 'Fusadems (vendor guide; not independent market evidence)',
        sourceDate: '9 November 2026',
        url: 'https://www.fusadems.com/blog/collect-school-fees-mobile-money',
      },
    ],
  },
];
