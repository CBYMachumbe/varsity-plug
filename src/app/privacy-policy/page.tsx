import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Shield, Users, BarChart, Lock, UserCog, Mail } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold">Privacy Policy</h1>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Varsity Plug Privacy Policy</CardTitle>
          <CardDescription>
            Last updated: {new Date("2024/10/23").toLocaleDateString()}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mb-4">
            At Varsity Plug, we are committed to protecting your privacy and
            ensuring the security of your personal information. This Privacy
            Policy explains how we collect, use, disclose, and safeguard your
            data when you use our website and services.
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <Shield className="mb-2 h-8 w-8 text-blue-500" />
            <CardTitle>Information We Collect</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Personal information (e.g., name, email address, phone number)
              </li>
              <li>
                Educational information (e.g., grades, test scores, academic
                history)
              </li>
              <li>
                Usage data (e.g., how you interact with our website and
                services)
              </li>
              <li>Device and browser information</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Users className="mb-2 h-8 w-8 text-green-500" />
            <CardTitle>How We Use Your Information</CardTitle>
          </CardHeader>
          <CardContent>
            <p>We use your information to:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Provide and improve our services</li>
              <li>Personalize your experience</li>
              <li>Communicate with you about our services</li>
              <li>Analyze usage patterns and trends</li>
              <li>Comply with legal obligations</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <BarChart className="mb-2 h-8 w-8 text-purple-500" />
            <CardTitle>Data Sharing and Disclosure</CardTitle>
          </CardHeader>
          <CardContent>
            <p>We may share your information with:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Universities and educational institutions (with your consent)
              </li>
              <li>Service providers who assist in our operations</li>
              <li>Legal authorities when required by law</li>
            </ul>
            <p className="mt-2">
              We do not sell your personal information to third parties.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Lock className="mb-2 h-8 w-8 text-red-500" />
            <CardTitle>Data Security</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              We implement various security measures to protect your data,
              including:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Encryption of sensitive information</li>
              <li>Regular security audits</li>
              <li>Access controls and authentication measures</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <UserCog className="mb-2 h-8 w-8 text-yellow-500" />
            <CardTitle>Your Rights and Choices</CardTitle>
          </CardHeader>
          <CardContent>
            <p>You have the right to:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Access and update your personal information</li>
              <li>Request deletion of your data</li>
              <li>Opt-out of certain data processing activities</li>
              <li>Withdraw consent for data sharing with universities</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Mail className="mb-2 h-8 w-8 text-indigo-500" />
            <CardTitle>Contact Us</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              If you have any questions about this Privacy Policy, please
              contact us at:
              <br />
              Email: privacy@varsity-plug.com
              <br />
              Address: 123 Education Lane, Knowledge City, EX 12345
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
