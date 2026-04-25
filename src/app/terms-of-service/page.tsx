import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CheckCircle,
  UserPlus,
  FileText,
  Copyright,
  School,
  ShieldAlert,
  RefreshCcw,
  Mail,
  CreditCard,
  Scale,
  Ban,
  UserX,
} from "lucide-react";

export default function TermsOfServicePage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-2 text-3xl font-bold">Terms of Service</h1>
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Varsity Plug Terms of Service</CardTitle>
          <CardDescription>
            Last updated: {new Date("2026/04/25").toLocaleDateString()}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-sm leading-relaxed">
          <p>
            These Terms of Service (&quot;Terms&quot;) constitute a legally binding
            agreement between you (&quot;User&quot;, &quot;you&quot;, or &quot;your&quot;) and Varsity Plug
            (&quot;Varsity Plug&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) governing your access to and
            use of the Varsity Plug website, platform, and related services
            (collectively, the &quot;Platform&quot;).
          </p>
          <p>
            By accessing or using the Platform, by clicking &quot;I agree&quot;, or by
            creating an account, you acknowledge that you have read, understood,
            and agree to be bound by these Terms and our Privacy Policy, which
            is incorporated herein by reference. These Terms shall be governed
            by and construed in accordance with the laws of the Republic of
            South Africa.
          </p>
          <p>
            If you do not agree to any provision of these Terms, you must
            immediately discontinue your use of the Platform.
          </p>
        </CardContent>
      </Card>

      <div className="mb-6 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <FileText className="mb-2 h-8 w-8 text-blue-500" />
            <CardTitle>1. Definitions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm leading-relaxed">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>&quot;APS&quot;</strong> means the Admission Point Score, a
                standardised points system used by South African universities to
                assess undergraduate admission applications.
              </li>
              <li>
                <strong>&quot;Content&quot;</strong> means all text, data, graphics,
                software, course information, university data, and other
                materials made available on or through the Platform.
              </li>
              <li>
                <strong>&quot;CPA&quot;</strong> means the Consumer Protection Act, 68
                of 2008.
              </li>
              <li>
                <strong>&quot;ECTA&quot;</strong> means the Electronic Communications
                and Transactions Act, 25 of 2002.
              </li>
              <li>
                <strong>&quot;Free Plan&quot;</strong> means the no-cost tier of the
                Platform providing limited access to features as specified in
                clause 4.
              </li>
              <li>
                <strong>&quot;PayFast&quot;</strong> means PayFast (PTY) Ltd, the
                payment service provider used by Varsity Plug to process
                Subscription Fees.
              </li>
              <li>
                <strong>&quot;POPIA&quot;</strong> means the Protection of Personal
                Information Act, 4 of 2013.
              </li>
              <li>
                <strong>&quot;Premium Plan&quot;</strong> means the paid subscription
                tier granting full access to all Platform features upon payment
                of the applicable Subscription Fee.
              </li>
              <li>
                <strong>&quot;Subscription Fee&quot;</strong> means the annual fee
                payable for the Premium Plan, currently set at R79 (South
                African Rand) per annum, exclusive of any applicable taxes.
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <UserPlus className="mb-2 h-8 w-8 text-green-500" />
            <CardTitle>2. Eligibility &amp; Minors</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed">
            <p>To use the Platform, you must:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Be a natural person (individual users only; corporate entities
                may not register as end-users);
              </li>
              <li>
                Have the legal capacity to enter into a binding agreement. If
                you are under 18 years of age, you must obtain the consent of
                your parent or legal guardian prior to registering; and
              </li>
              <li>
                Not be prohibited from using the Platform under applicable law.
              </li>
            </ul>
            <p>
              <strong>Minors (persons under 18 years):</strong> The Platform is
              primarily intended for use by Grade 12 learners who may be under
              the age of 18. By registering a minor or granting consent on
              behalf of a minor, a parent or legal guardian:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Agrees to these Terms on behalf of the minor;</li>
              <li>
                Consents to the processing of the minor&apos;s Personal Information
                as set out in the Privacy Policy in accordance with section 35
                of POPIA; and
              </li>
              <li>
                Accepts responsibility for ensuring the minor&apos;s compliance with
                these Terms.
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <UserPlus className="mb-2 h-8 w-8 text-blue-500" />
            <CardTitle>3. User Accounts</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                You must provide accurate, current, and complete information
                when creating an account and must keep such information updated
                at all times.
              </li>
              <li>
                You are solely responsible for maintaining the confidentiality
                of your account credentials (email address and password) and
                for all activities that occur under your account.
              </li>
              <li>
                You must immediately notify us at{" "}
                <a
                  href="mailto:privacy@varsity-plug.com"
                  className="underline"
                >
                  privacy@varsity-plug.com
                </a>{" "}
                upon becoming aware of any unauthorised access to or use of
                your account.
              </li>
              <li>
                You may not create more than one account, share your account
                with any third party, or transfer your account to another
                person.
              </li>
              <li>
                We reserve the right to refuse registration or cancel accounts
                at our sole discretion, subject to applicable law.
              </li>
              <li>
                Where you register using a third-party OAuth provider (Google
                or Discord), the terms and privacy policies of those providers
                also apply to the extent of your use of those services.
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CreditCard className="mb-2 h-8 w-8 text-emerald-500" />
            <CardTitle>4. Subscription Plans &amp; Payment Terms</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed">
            <p>
              <strong>(a) Free Plan:</strong> Provides access to the APS
              calculator and up to three (3) course matches, with limited
              university overview functionality, at no charge.
            </p>
            <p>
              <strong>(b) Premium Plan:</strong> Provides full access to all
              course matches, fit score rankings, deadline reminders, and PDF
              report export functionality, upon payment of the annual
              Subscription Fee.
            </p>
            <p>
              <strong>(c) Payment:</strong> All payments are processed by
              PayFast (PTY) Ltd. By initiating a Premium subscription, you
              authorise Varsity Plug to collect the Subscription Fee via
              PayFast. Payment card details are processed solely by PayFast and
              are not stored by Varsity Plug. You agree to PayFast&apos;s terms and
              privacy policy independently.
            </p>
            <p>
              <strong>(d) Subscription Period &amp; Renewal:</strong> The
              Premium Plan subscription is annual. Upon expiry, access will
              revert to the Free Plan unless renewed. There is no automatic
              recurring billing.
            </p>
            <p>
              <strong>(e) Refund Policy:</strong> All Subscription Fees are
              non-refundable, save where required by applicable law, including
              the CPA where applicable.
            </p>
            <p>
              <strong>(f) Price Changes:</strong> We reserve the right to
              revise the Subscription Fee upon not less than 30 days&apos; written
              notice to registered users.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <Ban className="mb-2 h-8 w-8 text-red-500" />
          <CardTitle>5. Acceptable Use of the Platform</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm leading-relaxed">
          <p>
            You agree to use the Platform solely for lawful purposes and in a
            manner consistent with these Terms. Without limiting the foregoing,
            you may not:
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Use the Platform to upload, transmit, or distribute any content
                that is unlawful, defamatory, obscene, threatening, abusive, or
                in violation of any third party&apos;s rights;
              </li>
              <li>
                Attempt to gain unauthorised access to any part of the
                Platform, its underlying systems, databases, or networks;
              </li>
              <li>
                Use automated scripts, bots, scrapers, or other programmatic
                means to access, monitor, or extract data from the Platform
                without prior written consent;
              </li>
              <li>
                Use the Platform for any commercial purpose, including
                reselling, redistributing, or sublicensing access, without our
                prior written consent;
              </li>
            </ul>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Impersonate any person or entity, or misrepresent your
                affiliation with any person or entity;
              </li>
              <li>
                Submit false, misleading, or inaccurate information including
                academic grades or personal details;
              </li>
              <li>
                Introduce malware, viruses, or any other harmful code into the
                Platform;
              </li>
              <li>
                Circumvent, disable, or interfere with security features of the
                Platform, including access controls and subscription
                verification mechanisms;
              </li>
              <li>
                Violate any applicable law or regulation, including POPIA,
                ECTA, and the CPA.
              </li>
            </ul>
          </div>
          <p>
            We reserve the right to investigate and take appropriate legal
            action against any violation of these provisions, including
            suspension or termination of your account and referral to law
            enforcement authorities.
          </p>
        </CardContent>
      </Card>

      <div className="mb-6 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <Copyright className="mb-2 h-8 w-8 text-red-500" />
            <CardTitle>6. Intellectual Property</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed">
            <p>
              All intellectual property rights in the Platform and its Content,
              including without limitation the software, design, text, graphics,
              course data, university information, and compilation thereof, are
              owned by or licensed to Varsity Plug and are protected under
              applicable South African and international intellectual property
              laws.
            </p>
            <p>
              Subject to your compliance with these Terms, Varsity Plug grants
              you a limited, non-exclusive, non-transferable, revocable licence
              to access and use the Platform for your personal, non-commercial
              purposes only.
            </p>
            <p>
              You may not reproduce, modify, adapt, translate, reverse engineer,
              decompile, disassemble, publicly display, publish, or distribute
              any Content or create derivative works thereof without our prior
              written consent.
            </p>
            <p>
              Academic data and preferences you enter into the Platform remain
              your own. You grant us a limited licence to process such data
              solely for the purposes described in the Privacy Policy.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <School className="mb-2 h-8 w-8 text-yellow-500" />
            <CardTitle>7. University &amp; Course Information Disclaimer</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed">
            <p>
              The course and university information made available on the
              Platform is provided for general guidance and informational
              purposes only. Varsity Plug:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Does not warrant the accuracy, completeness, currency, or
                fitness for purpose of any course or university information on
                the Platform;
              </li>
              <li>
                Is not affiliated with, endorsed by, or acting as an agent of
                any university or institution listed on the Platform;
              </li>
              <li>
                Does not guarantee admission to any institution or programme
                based on APS calculations or course match recommendations
                generated by the Platform;
              </li>
              <li>
                Expressly disclaims liability for any decisions made in reliance
                on Platform-generated recommendations.
              </li>
            </ul>
            <p>
              You are strongly advised to verify all admission requirements,
              deadlines, and course details directly with the relevant
              institution. Admission criteria, minimum APS requirements, and
              application processes are subject to change by universities
              without notice to Varsity Plug.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <ShieldAlert className="mb-2 h-8 w-8 text-orange-500" />
            <CardTitle>8. Limitation of Liability</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed">
            <p>To the fullest extent permitted by applicable law, including the CPA:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                The Platform is provided on an &quot;as is&quot; and &quot;as available&quot;
                basis, without warranties of any kind, express or implied,
                including warranties of merchantability, fitness for a
                particular purpose, or non-infringement;
              </li>
              <li>
                Varsity Plug shall not be liable for any indirect, incidental,
                special, consequential, or punitive damages, including loss of
                data, loss of revenue, or loss of opportunity, arising out of
                or in connection with your use of or inability to use the
                Platform;
              </li>
              <li>
                Our aggregate liability to you for any direct damages shall not
                exceed the Subscription Fee paid by you in the 12 months
                preceding the claim; and
              </li>
              <li>
                We do not warrant that the Platform will be uninterrupted,
                error-free, or free of viruses or other harmful components.
              </li>
            </ul>
            <p>
              Nothing in these Terms excludes or limits liability that cannot be
              excluded or limited under applicable law, including liability for
              death or personal injury caused by negligence or fraudulent
              misrepresentation.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <UserX className="mb-2 h-8 w-8 text-red-600" />
            <CardTitle>9. Suspension &amp; Termination</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed">
            <p>
              <strong>(a) By Varsity Plug:</strong> We may suspend or terminate
              your account and access to the Platform, with or without notice,
              if:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>You breach any provision of these Terms;</li>
              <li>
                We are required to do so by law or a competent authority;
              </li>
              <li>
                We reasonably suspect fraudulent, abusive, or harmful conduct;
                or
              </li>
              <li>
                We elect to discontinue the Platform or any part thereof.
              </li>
            </ul>
            <p>
              <strong>(b) By You:</strong> You may close your account at any
              time by contacting us at{" "}
              <a href="mailto:privacy@varsity-plug.com" className="underline">
                privacy@varsity-plug.com
              </a>
              . Closure will not entitle you to a refund of any prepaid
              Subscription Fees.
            </p>
            <p>
              <strong>(c) Effect of Termination:</strong> Upon termination,
              your licence to use the Platform ceases immediately. Provisions of
              these Terms that by their nature should survive termination
              (including intellectual property, limitation of liability, and
              governing law) shall do so.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <Scale className="mb-2 h-8 w-8 text-indigo-500" />
          <CardTitle>
            10. Governing Law, Jurisdiction &amp; Dispute Resolution
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm leading-relaxed">
          <p>
            These Terms are governed by and shall be construed in accordance
            with the laws of the Republic of South Africa, including but not
            limited to POPIA, ECTA, and the CPA, without regard to conflict of
            law principles.
          </p>
          <p>
            Subject to the dispute resolution procedure below, you irrevocably
            consent to the exclusive jurisdiction of the courts of the Republic
            of South Africa in respect of any dispute arising out of or in
            connection with these Terms or the Platform.
          </p>
          <p>
            <strong>Dispute Resolution:</strong> Before initiating legal
            proceedings, the parties agree to attempt to resolve any dispute
            through good-faith negotiation. Either party may initiate this
            process by delivering written notice of the dispute to the other
            party. If the dispute is not resolved within 30 days of such notice,
            either party may pursue its legal remedies.
          </p>
          <p>
            Nothing herein prevents either party from seeking urgent or interim
            relief from a competent court where necessary to prevent irreparable
            harm.
          </p>
        </CardContent>
      </Card>

      <div className="mb-6 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <RefreshCcw className="mb-2 h-8 w-8 text-indigo-500" />
            <CardTitle>11. Amendments to Terms</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed">
            <p>
              We reserve the right to amend these Terms at any time. Material
              amendments will be communicated to registered users via email to
              the address on record with not less than 14 days&apos; prior notice.
              Non-material amendments (such as typographical corrections) take
              effect immediately upon publication.
            </p>
            <p>
              Your continued use of the Platform following the effective date of
              any amendment constitutes your acceptance of the revised Terms. If
              you do not agree to the amended Terms, you must cease use of the
              Platform and may close your account.
            </p>
            <p>
              The &quot;Last updated&quot; date at the head of these Terms indicates when
              they were last revised. Prior versions are available upon written
              request.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CheckCircle className="mb-2 h-8 w-8 text-green-600" />
            <CardTitle>12. General Provisions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed">
            <p>
              <strong>Severability:</strong> If any provision of these Terms is
              found to be invalid, unlawful, or unenforceable by a court of
              competent jurisdiction, such provision shall be severed, and the
              remaining provisions shall continue in full force and effect.
            </p>
            <p>
              <strong>Entire Agreement:</strong> These Terms, together with the
              Privacy Policy, constitute the entire agreement between you and
              Varsity Plug with respect to the Platform and supersede all prior
              or contemporaneous agreements, representations, or understandings.
            </p>
            <p>
              <strong>Waiver:</strong> Our failure to enforce any right or
              provision of these Terms shall not constitute a waiver of such
              right or provision.
            </p>
            <p>
              <strong>Assignment:</strong> You may not assign or transfer any
              of your rights or obligations under these Terms without our prior
              written consent. We may assign our rights and obligations without
              restriction.
            </p>
            <p>
              <strong>Electronic Communications:</strong> In accordance with
              section 22 of ECTA, you consent to receive communications from us
              electronically and agree that all electronic communications
              satisfy any legal requirement that such communications be in
              writing.
            </p>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <Mail className="mb-2 h-8 w-8 text-teal-500" />
            <CardTitle>13. Contact Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed">
            <p>
              For any questions, complaints, or requests relating to these
              Terms, please contact us:
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-md bg-muted p-4 space-y-1">
                <p>
                  <strong>Legal Queries</strong>
                </p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:legal@varsity-plug.com"
                    className="underline"
                  >
                    legal@varsity-plug.com
                  </a>
                </p>
                <p>
                  Physical Address: [Registered business address, South Africa]
                </p>
              </div>
              <div className="rounded-md bg-muted p-4 space-y-1">
                <p>
                  <strong>Privacy &amp; Data Requests</strong>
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
                <p>Response Time: Within 30 days of receipt</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
