import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Shield,
  Users,
  BarChart,
  Lock,
  UserCog,
  Mail,
  Globe,
  Database,
  AlertTriangle,
  Clock,
  FileSearch,
  Building,
} from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-2 text-3xl font-bold">Privacy Policy</h1>
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Varsity Plug Privacy Policy</CardTitle>
          <CardDescription>
            Last updated: {new Date("2026/04/25").toLocaleDateString()}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-sm leading-relaxed">
          <p>
            This Privacy Policy (&quot;Policy&quot;) is published by Varsity Plug
            (&quot;Varsity Plug&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) in accordance with the
            Protection of Personal Information Act, 4 of 2013 (&quot;POPIA&quot;) and any
            regulations promulgated thereunder. This Policy governs the
            collection, processing, storage, disclosure, and destruction of
            Personal Information obtained from users (&quot;Data Subjects&quot;) of the
            Varsity Plug website and platform (collectively, the
            &quot;Platform&quot;).
          </p>
          <p>
            By accessing or using the Platform, you acknowledge that you have
            read and understood this Policy and consent to the processing of
            your Personal Information as described herein. If you do not agree
            to the terms of this Policy, you must immediately discontinue use
            of the Platform.
          </p>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <FileSearch className="mb-2 h-8 w-8 text-blue-500" />
          <CardTitle>1. Definitions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm leading-relaxed">
          <p>
            For the purposes of this Policy, the following terms shall bear the
            meanings ascribed to them in POPIA unless the context otherwise
            indicates:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>&quot;Data Subject&quot;</strong> means the natural person to whom
              Personal Information relates, being a registered user of the
              Platform.
            </li>
            <li>
              <strong>&quot;Information Officer&quot;</strong> means the person designated
              by Varsity Plug in terms of section 55 of POPIA, responsible for
              facilitating compliance with the conditions for the lawful
              processing of Personal Information.
            </li>
            <li>
              <strong>&quot;Information Regulator&quot;</strong> means the regulatory body
              established in terms of section 39 of POPIA.
            </li>
            <li>
              <strong>&quot;Operator&quot;</strong> means a person who processes Personal
              Information for a Responsible Party in terms of a contract or
              mandate, without coming under the direct authority of that
              Responsible Party.
            </li>
            <li>
              <strong>&quot;Personal Information&quot;</strong> has the meaning ascribed to
              it in POPIA and includes, but is not limited to, information
              relating to the identity, contact details, demographic
              information, academic performance, financial particulars, and
              online activity of a Data Subject.
            </li>
            <li>
              <strong>&quot;Processing&quot;</strong> means any operation or activity,
              whether or not by automatic means, concerning Personal
              Information, including collection, receipt, recording,
              organisation, collation, storage, updating or modification,
              retrieval, alteration, consultation, use, dissemination,
              distribution, or destruction thereof.
            </li>
            <li>
              <strong>&quot;Responsible Party&quot;</strong> means Varsity Plug, being the
              private body which, alone or in conjunction with others,
              determines the purpose of and means for processing Personal
              Information.
            </li>
          </ul>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <Building className="mb-2 h-8 w-8 text-indigo-500" />
          <CardTitle>2. Responsible Party &amp; Information Officer</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm leading-relaxed">
          <p>The Responsible Party for the purposes of this Policy is:</p>
          <div className="rounded-md bg-muted p-4">
            <p>
              <strong>Varsity Plug</strong>
            </p>
            <p>Physical Address: [Registered business address, South Africa]</p>
            <p>
              Email:{" "}
              <a
                href="mailto:privacy@varsity-plug.com"
                className="underline"
              >
                privacy@varsity-plug.com
              </a>
            </p>
          </div>
          <p>
            Varsity Plug has designated an Information Officer as required by
            section 55 of POPIA. All requests, queries, or complaints relating
            to the processing of Personal Information may be directed to the
            Information Officer at{" "}
            <a href="mailto:privacy@varsity-plug.com" className="underline">
              privacy@varsity-plug.com
            </a>
            .
          </p>
        </CardContent>
      </Card>

      <div className="mb-6 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <Shield className="mb-2 h-8 w-8 text-blue-500" />
            <CardTitle>3. Personal Information We Process</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed">
            <p>
              We process the following categories of Personal Information:
            </p>
            <p>
              <strong>(a) Identity &amp; Contact Information:</strong>
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>First name and last name</li>
              <li>Email address</li>
              <li>
                Encrypted password (bcrypt hashed; plaintext passwords are
                never stored)
              </li>
            </ul>
            <p>
              <strong>(b) Academic Information:</strong>
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Subject grades and marks per subject</li>
              <li>Grade level (e.g., Grade 12)</li>
              <li>Computed Admission Point Score (APS)</li>
            </ul>
            <p>
              <strong>(c) Preference &amp; Profile Information:</strong>
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Career interests and aspirations</li>
              <li>Academic interests</li>
              <li>Preferred study locations (cities)</li>
            </ul>
            <p>
              <strong>(d) Payment &amp; Subscription Information:</strong>
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Subscription plan status (free / premium)</li>
              <li>Payment reference number (issued by PayFast)</li>
              <li>Subscription amount, start date, and expiry date</li>
              <li>Payment status (active / expired / cancelled)</li>
              <li>
                Note: Full payment card details are processed exclusively by
                PayFast and are not stored by Varsity Plug.
              </li>
            </ul>
            <p>
              <strong>(e) Technical &amp; Usage Information:</strong>
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>IP address (IPv4/IPv6)</li>
              <li>
                Geolocation data derived from IP address (country, region,
                city)
              </li>
              <li>
                Event logs (e.g., registration, APS calculation, course
                computation, report export, upgrade initiation)
              </li>
              <li>Session tokens and authentication data</li>
            </ul>
            <p>
              <strong>(f) Third-Party Authentication Information:</strong>
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>
                OAuth provider identifiers (Google and/or Discord account IDs)
              </li>
              <li>
                OAuth access tokens and refresh tokens (stored solely to
                maintain authentication sessions)
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Users className="mb-2 h-8 w-8 text-green-500" />
            <CardTitle>4. Lawful Grounds for Processing</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed">
            <p>
              In accordance with section 11 of POPIA, we process Personal
              Information only where one or more of the following lawful grounds
              applies:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>Consent (section 11(1)(a)):</strong> Where you have
                provided voluntary, specific, informed, and unambiguous consent
                to the processing of your Personal Information for a specified
                purpose, including consent to receive transactional
                communications and to authenticate via third-party providers.
              </li>
              <li>
                <strong>Contractual Necessity (section 11(1)(b)):</strong>{" "}
                Where processing is necessary for the performance of a contract
                to which you are a party, or to take steps at your request
                prior to entering into a contract — for example, to provide APS
                calculation services, course matching, and subscription
                management.
              </li>
              <li>
                <strong>Legitimate Interest (section 11(1)(f)):</strong> Where
                processing is necessary for pursuing our legitimate interests or
                those of a third party, provided such interests are not
                overridden by your rights and interests — for example, fraud
                prevention, platform security, and internal analytics.
              </li>
              <li>
                <strong>Legal Obligation (section 11(1)(c)):</strong> Where
                processing is necessary to comply with an obligation imposed by
                law, including financial record-keeping and responses to lawful
                authority directives.
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <BarChart className="mb-2 h-8 w-8 text-purple-500" />
            <CardTitle>5. Purpose of Processing</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed">
            <p>
              In accordance with the purpose specification condition in section
              13 of POPIA, we process your Personal Information for the
              following specified, explicit, and legitimate purposes:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>Service Delivery:</strong> To register and maintain your
                account, calculate your APS score, and generate personalised
                university course recommendations.
              </li>
              <li>
                <strong>Subscription Management:</strong> To process and manage
                your premium subscription, including payment verification via
                PayFast and subscription lifecycle management.
              </li>
              <li>
                <strong>Report Generation:</strong> To compile and deliver
                downloadable PDF reports of your course matches (premium
                feature).
              </li>
              <li>
                <strong>Platform Personalisation:</strong> To tailor course and
                university recommendations based on your academic profile,
                career interests, and geographic preferences.
              </li>
              <li>
                <strong>Analytics &amp; Service Improvement:</strong> To analyse
                aggregated usage patterns (e.g., registration, grade entry,
                course computation, upgrade initiation) and platform performance
                for the purpose of improving the Platform.
              </li>
              <li>
                <strong>Security &amp; Fraud Prevention:</strong> To detect,
                investigate, and prevent fraudulent or unauthorised access, and
                to protect the integrity of the Platform.
              </li>
              <li>
                <strong>Legal Compliance:</strong> To comply with applicable
                laws, regulations, and lawful directives of competent
                authorities.
              </li>
              <li>
                <strong>Communication:</strong> To send transactional
                communications relating to your account, subscription status,
                and material service updates.
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <AlertTriangle className="mb-2 h-8 w-8 text-orange-500" />
            <CardTitle>
              6. Processing of Children&apos;s Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed">
            <p>
              In terms of section 35 of POPIA, Varsity Plug recognises that its
              primary user base includes learners who may be under the age of 18
              years (&quot;child&quot; as defined in POPIA). The following conditions
              apply:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                The processing of a child&apos;s Personal Information is prohibited
                unless a competent person (being a parent or legal guardian) has
                consented to such processing, or processing is otherwise
                permitted by law.
              </li>
              <li>
                Where a user is under 18 years of age, we require that a parent
                or legal guardian read and consent to this Policy on the
                child&apos;s behalf prior to the child registering an account or
                using the Platform.
              </li>
              <li>
                By registering an account or granting consent on behalf of a
                minor, the parent or guardian confirms they are a &quot;competent
                person&quot; as defined in POPIA and consents to the processing
                described in this Policy.
              </li>
              <li>
                We do not knowingly process the Personal Information of minors
                without appropriate parental or guardian consent. If we become
                aware that a minor has registered without such consent, we will
                take steps to delete the relevant Personal Information without
                undue delay.
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <Globe className="mb-2 h-8 w-8 text-teal-500" />
          <CardTitle>7. Disclosure to Third Parties and Operators</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm leading-relaxed">
          <p>
            We do not sell, rent, or trade your Personal Information. We may
            disclose your Personal Information to third parties only in the
            following circumstances and subject to the following conditions:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b">
                  <th className="py-2 pr-4 text-left font-semibold">
                    Third Party / Operator
                  </th>
                  <th className="py-2 pr-4 text-left font-semibold">
                    Purpose
                  </th>
                  <th className="py-2 text-left font-semibold">Location</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr>
                  <td className="py-2 pr-4 align-top">PayFast (PTY) Ltd</td>
                  <td className="py-2 pr-4 align-top">
                    Payment processing and subscription billing
                  </td>
                  <td className="py-2 align-top">South Africa</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 align-top">Google LLC</td>
                  <td className="py-2 pr-4 align-top">
                    OAuth 2.0 authentication (where you elect to sign in with
                    Google)
                  </td>
                  <td className="py-2 align-top">United States</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 align-top">Discord Inc.</td>
                  <td className="py-2 pr-4 align-top">
                    OAuth 2.0 authentication (where you elect to sign in with
                    Discord)
                  </td>
                  <td className="py-2 align-top">United States</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 align-top">
                    Database &amp; Hosting Provider
                  </td>
                  <td className="py-2 pr-4 align-top">
                    Storage and processing of Platform data (MySQL database)
                  </td>
                  <td className="py-2 align-top">South Africa / [Region]</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 align-top">
                    Competent Authorities
                  </td>
                  <td className="py-2 pr-4 align-top">
                    Where required by law, court order, or lawful direction
                  </td>
                  <td className="py-2 align-top">South Africa</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            All Operators engaged by Varsity Plug are bound by contractual
            obligations no less protective than the conditions set out in this
            Policy and are required to process Personal Information only on our
            instructions and in accordance with POPIA.
          </p>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <Globe className="mb-2 h-8 w-8 text-cyan-500" />
          <CardTitle>8. Trans-Border Flows of Personal Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm leading-relaxed">
          <p>
            In terms of section 72 of POPIA, we may transfer your Personal
            Information to third parties in foreign countries only where:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              The recipient country has laws that provide adequate protection
              substantially similar to the conditions for the lawful processing
              of Personal Information as set out in POPIA; or
            </li>
            <li>You have consented to the transfer; or</li>
            <li>
              The transfer is necessary for the performance of a contract
              between you and Varsity Plug, or for the implementation of
              pre-contractual measures taken at your request; or
            </li>
            <li>
              The transfer is for your benefit and it is not reasonably
              practicable to obtain your consent and you would, in all
              likelihood, have consented.
            </li>
          </ul>
          <p>
            Where you elect to authenticate via Google or Discord, limited
            Personal Information (account identifier and authentication tokens)
            is transmitted to servers operated by those entities in the United
            States. By electing to use these authentication methods, you consent
            to this trans-border transfer. We recommend you review the privacy
            policies of these providers independently.
          </p>
        </CardContent>
      </Card>

      <div className="mb-6 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <Clock className="mb-2 h-8 w-8 text-amber-500" />
            <CardTitle>9. Retention and Destruction of Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed">
            <p>
              We retain your Personal Information only for as long as is
              necessary to fulfil the purposes for which it was collected, or as
              required by applicable law. The following indicative retention
              periods apply:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>Account data</strong> (name, email, password): Retained
                for the duration of the account and for a period of 3 years
                following account closure, unless a shorter period is required
                by law.
              </li>
              <li>
                <strong>Academic &amp; preference data:</strong> Retained for
                the duration of the active account and deleted upon verified
                account closure.
              </li>
              <li>
                <strong>Subscription &amp; payment records:</strong> Retained
                for a minimum of 5 years in accordance with South African
                financial record-keeping requirements under the Companies Act
                and VAT Act.
              </li>
              <li>
                <strong>Event log &amp; analytics data:</strong> Retained in
                identifiable form for 12 months, after which it is anonymised
                or deleted.
              </li>
              <li>
                <strong>OAuth tokens:</strong> Retained only for the duration
                of the active session and deleted upon session expiry or account
                disconnection.
              </li>
            </ul>
            <p>
              Upon expiry of the applicable retention period, Personal
              Information shall be destroyed or de-identified in a manner that
              prevents reconstruction.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Lock className="mb-2 h-8 w-8 text-red-500" />
            <CardTitle>10. Security Safeguards</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed">
            <p>
              In accordance with section 19 of POPIA, Varsity Plug implements
              appropriate technical and organisational security measures to
              protect Personal Information against loss, damage, unauthorised
              access, disclosure, interference, or destruction, including:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>Encryption at rest:</strong> Passwords are stored
                exclusively as bcrypt hashes; no plaintext credentials are
                retained.
              </li>
              <li>
                <strong>Encryption in transit:</strong> All data transmitted
                between the client and our servers is encrypted via TLS/SSL.
              </li>
              <li>
                <strong>Access controls:</strong> Role-based access controls
                restrict access to Personal Information to authorised personnel
                only (admin / premium / learner role segmentation).
              </li>
              <li>
                <strong>Authentication:</strong> Session-based authentication
                with cryptographically signed session tokens.
              </li>
              <li>
                <strong>Regular security reviews:</strong> We conduct periodic
                security assessments of the Platform and its infrastructure.
              </li>
              <li>
                <strong>Operator compliance:</strong> All Operators are
                contractually required to maintain equivalent security
                standards.
              </li>
            </ul>
            <p>
              Notwithstanding the above, no system can guarantee absolute
              security. You are responsible for maintaining the confidentiality
              of your account credentials.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <AlertTriangle className="mb-2 h-8 w-8 text-red-600" />
            <CardTitle>11. Data Breach Notification</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed">
            <p>
              In the event of a security compromise involving Personal
              Information (a &quot;security compromise&quot; as contemplated in section
              22 of POPIA), Varsity Plug shall:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Notify the Information Regulator as soon as reasonably possible
                following discovery of the compromise;
              </li>
              <li>
                Notify affected Data Subjects as soon as reasonably possible,
                where such notification is required by the Information Regulator
                or where it is in the interests of the affected Data Subject to
                do so; and
              </li>
              <li>
                Take all reasonable steps to mitigate the harm arising from the
                compromise.
              </li>
            </ul>
            <p>
              Notifications will be dispatched to the email address associated
              with your account and will describe the nature of the compromise,
              the categories of Personal Information affected, and the steps
              taken in response.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <UserCog className="mb-2 h-8 w-8 text-yellow-500" />
            <CardTitle>12. Rights of Data Subjects</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed">
            <p>As a Data Subject, you have the following rights under POPIA:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>Right of Access (section 23):</strong> You may request
                confirmation as to whether we hold Personal Information about
                you and request access to such information.
              </li>
              <li>
                <strong>
                  Right to Correction or Deletion (section 24):
                </strong>{" "}
                You may request the correction or deletion of inaccurate,
                irrelevant, excessive, out-of-date, incomplete, misleading, or
                unlawfully obtained Personal Information.
              </li>
              <li>
                <strong>Right to Object (section 11(3)):</strong> You may
                object to the processing of your Personal Information on
                reasonable grounds relating to your particular situation.
              </li>
              <li>
                <strong>Right to Withdraw Consent:</strong> Where processing is
                based on your consent, you may withdraw such consent at any
                time without affecting the lawfulness of processing prior to
                withdrawal.
              </li>
              <li>
                <strong>Right to Complain:</strong> You may lodge a complaint
                with the Information Regulator if you believe your Personal
                Information has been processed in violation of POPIA.
              </li>
            </ul>
            <p>
              To exercise any of the above rights, submit a written request to{" "}
              <a
                href="mailto:privacy@varsity-plug.com"
                className="underline"
              >
                privacy@varsity-plug.com
              </a>
              . We will respond within 30 days of receipt of a valid request.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <Database className="mb-2 h-8 w-8 text-gray-500" />
          <CardTitle>13. Information Regulator Contact Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm leading-relaxed">
          <p>
            If you are dissatisfied with the manner in which we have handled
            your Personal Information or any request made in terms of this
            Policy, you may lodge a complaint with the Information Regulator of
            South Africa:
          </p>
          <div className="rounded-md bg-muted p-4 space-y-1">
            <p>
              <strong>The Information Regulator (South Africa)</strong>
            </p>
            <p>
              Physical Address: JD House, 27 Stiemens Street, Braamfontein,
              Johannesburg, 2001
            </p>
            <p>
              Postal Address: P.O Box 31533, Braamfontein, Johannesburg, 2017
            </p>
            <p>
              Email:{" "}
              <a href="mailto:inforeg@justice.gov.za" className="underline">
                inforeg@justice.gov.za
              </a>
            </p>
            <p>
              Complaints Email:{" "}
              <a
                href="mailto:complaints.IR@justice.gov.za"
                className="underline"
              >
                complaints.IR@justice.gov.za
              </a>
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="mb-6 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <FileSearch className="mb-2 h-8 w-8 text-violet-500" />
            <CardTitle>14. Amendments to this Policy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm leading-relaxed">
            <p>
              Varsity Plug reserves the right to amend this Policy from time to
              time to reflect changes in applicable legislation, regulatory
              guidance, or our processing activities. Material amendments will
              be communicated to registered users via email to the address on
              record. The &quot;Last updated&quot; date at the top of this Policy
              indicates when it was last revised. Continued use of the Platform
              following notification of amendments constitutes acceptance of the
              revised Policy.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Mail className="mb-2 h-8 w-8 text-indigo-500" />
            <CardTitle>15. Contact the Information Officer</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm leading-relaxed">
            <p>
              All queries, requests, or complaints relating to this Policy or
              the processing of your Personal Information must be directed to
              the Information Officer:
            </p>
            <div className="rounded-md bg-muted p-4 space-y-1">
              <p>
                <strong>Information Officer — Varsity Plug</strong>
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:privacy@varsity-plug.com"
                  className="underline"
                >
                  privacy@varsity-plug.com
                </a>
              </p>
              <p>
                Physical Address: [Registered business address, South Africa]
              </p>
              <p>Response time: Within 30 days of receipt</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
