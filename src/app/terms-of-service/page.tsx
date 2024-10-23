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
} from "lucide-react";

export default function TermsOfServicePage() {
  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold">Terms of Service</h1>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Varsity Plug Terms of Service</CardTitle>
          <CardDescription>
            Last updated: {new Date("2024/10/23").toLocaleDateString()}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mb-4">
            Welcome to Varsity Plug. By using our website and services, you
            agree to comply with and be bound by the following terms and
            conditions. Please read these Terms of Service carefully before
            using Varsity Plug.
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CheckCircle className="mb-2 h-8 w-8 text-green-500" />
            <CardTitle>Acceptance of Terms</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              By accessing or using Varsity Plug, you agree to be bound by these
              Terms of Service and all applicable laws and regulations. If you
              do not agree with any part of these terms, you may not use our
              services.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <UserPlus className="mb-2 h-8 w-8 text-blue-500" />
            <CardTitle>User Accounts</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                You must provide accurate and complete information when creating
                an account.
              </li>
              <li>
                You are responsible for maintaining the confidentiality of your
                account and password.
              </li>
              <li>
                You agree to notify us immediately of any unauthorized use of
                your account.
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <FileText className="mb-2 h-8 w-8 text-purple-500" />
            <CardTitle>Use of Services</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              You agree to use Varsity Plug only for lawful purposes and in
              accordance with these Terms. You may not:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Use the service to transmit any unlawful, threatening, or
                abusive material
              </li>
              <li>
                Attempt to gain unauthorized access to any part of the service
              </li>
              <li>
                Use the service for any commercial purpose without our prior
                written consent
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Copyright className="mb-2 h-8 w-8 text-red-500" />
            <CardTitle>Intellectual Property</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              All content on Varsity Plug, including text, graphics, logos, and
              software, is the property of Varsity Plug or its content suppliers
              and is protected by copyright laws. You may not reproduce, modify,
              or distribute any of this content without our explicit permission.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <School className="mb-2 h-8 w-8 text-yellow-500" />
            <CardTitle>Disclaimer for Universities</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              Varsity Plug provides information about universities and courses
              as a service to our users. However:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                We do not guarantee the accuracy or completeness of university
                information.
              </li>
              <li>
                Universities are responsible for maintaining and updating their
                own information on our platform.
              </li>
              <li>
                Admission criteria and course details may change, and users
                should always verify information directly with the universities.
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <ShieldAlert className="mb-2 h-8 w-8 text-orange-500" />
            <CardTitle>Limitation of Liability</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              Varsity Plug and its affiliates will not be liable for any
              indirect, incidental, special, consequential, or punitive damages
              resulting from your use of or inability to use the service.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <RefreshCcw className="mb-2 h-8 w-8 text-indigo-500" />
            <CardTitle>Changes to Terms</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              We reserve the right to modify these Terms of Service at any time.
              We will notify users of any significant changes. Your continued
              use of Varsity Plug after changes are posted constitutes your
              acceptance of the modified terms.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Mail className="mb-2 h-8 w-8 text-teal-500" />
            <CardTitle>Contact Us</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              If you have any questions about these Terms of Service, please
              contact us at:
              <br />
              Email: legal@varsity-plug.com
              <br />
              Address: 123 Education Lane, Knowledge City, EX 12345
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
