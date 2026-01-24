"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Search } from "lucide-react";
import { VarsityCard } from "@/components/varsity";

const studentData = {
  name: "John Doe",
  apsScore: 32,
  maxApsScore: 42,
  grades: [
    { subject: "English", grade: 62 },
    { subject: "Mathematics", grade: 72 },
    { subject: "Physical Science", grade: 76 },
    { subject: "Life Sciences", grade: 82 },
    { subject: "Geography", grade: 79 },
    { subject: "History", grade: 88 },
  ],
  recommendedvarsities: [
    {
      varsityId: "14a1fd5e-222a-4b68-8740-9d45d1976d04",
      name: "Rhodes University",
      alias: "ru",
      avatar: "https://images.example.com/ru_avatar.png",
      banner: "https://images.example.com/ru_banner.png",
      location: "Makhanda (Grahamstown), Eastern Cape",
      hue: "#7C132E",
      isPublic: true,
      description:
        "A small, prestigious, and research-intensive university with a strong focus on undergraduate residential experience and postgraduate studies.",
      website: "https://www.ru.ac.za",
      applicationStartDate: "2025-04-01T00:00:00.000Z",
      applicationEndDate: "2025-09-30T00:00:00.000Z",
      applicationUrl: "https://www.ru.ac.za/admissiongateway/",
      type: "Public",
    },
    {
      varsityId: "19d3acb2-9afc-4266-a42c-e12e18909ef6",
      name: "Central University of Technology",
      alias: "cut",
      avatar: "https://images.example.com/cut_avatar.png",
      banner: "https://images.example.com/cut_banner.png",
      location: "Bloemfontein, Free State",
      hue: "#DAA520",
      isPublic: true,
      description:
        "A university of technology focused on producing graduates with industry-specific skills through its faculties of Engineering, Sciences, and Management Sciences.",
      website: "https://www.cut.ac.za",
      applicationStartDate: "2025-04-01T00:00:00.000Z",
      applicationEndDate: "2025-09-30T00:00:00.000Z",
      applicationUrl: "https://www.cut.ac.za/application-process",
      type: "Public",
    },
    {
      varsityId: "2defdad9-b989-4670-b458-eccb8ec1ee21",
      name: "Walter Sisulu University",
      alias: "wsu",
      avatar: "https://images.example.com/wsu_avatar.png",
      banner: "https://images.example.com/wsu_banner.png",
      location: "East London, Eastern Cape",
      hue: "#800080",
      isPublic: true,
      description:
        "A comprehensive university of technology in the Eastern Cape, created from the merger of three institutions and offering a range of academic programs.",
      website: "https://www.wsu.ac.za",
      applicationStartDate: "2025-04-01T00:00:00.000Z",
      applicationEndDate: "2025-10-31T00:00:00.000Z",
      applicationUrl:
        "https://www.wsu.ac.za/index.php/study-at-wsu/online-application",
      type: "Public",
    },
    {
      varsityId: "2f01dacf-f9b7-42c1-8db5-26122ebb4691",
      name: "University of Limpopo",
      alias: "ul",
      avatar: "https://images.example.com/ul_avatar.png",
      banner: "https://images.example.com/ul_banner.png",
      location: "Polokwane (Sovenga), Limpopo",
      hue: "#006400",
      isPublic: true,
      description:
        "A comprehensive university in the Limpopo province, known for its Turfloop Campus and strong focus on Health Sciences and agriculture.",
      website: "https://www.ul.ac.za",
      applicationStartDate: "2025-04-01T00:00:00.000Z",
      applicationEndDate: "2025-09-30T00:00:00.000Z",
      applicationUrl: "https://www.ul.ac.za/content/admission/application",
      type: "Public",
    },
    {
      varsityId: "43534294-d1c4-427e-bbe9-092c00b446b6",
      name: "Tshwane University of Technology",
      alias: "tut",
      avatar: "https://images.example.com/tut_avatar.png",
      banner: "https://images.example.com/tut_banner.png",
      location: "Pretoria, Gauteng",
      hue: "#8B0000",
      isPublic: true,
      description:
        "One of the largest residential universities of technology in South Africa, specializing in career-focused education and applied sciences.",
      website: "https://www.tut.ac.za",
      applicationStartDate: "2025-04-01T00:00:00.000Z",
      applicationEndDate: "2025-09-30T00:00:00.000Z",
      applicationUrl: "https://www.tut.ac.za/study-at-tut/application",
      type: "Public",
    },
    {
      varsityId: "4618c9f8-6a19-40ad-ba66-f2bcbdd99d95",
      name: "Nelson Mandela University",
      alias: "nmu",
      avatar: "https://images.example.com/nmu_avatar.png",
      banner: "https://images.example.com/nmu_banner.png",
      location: "Gqeberha (Port Elizabeth), Eastern Cape",
      hue: "#00AEEF",
      isPublic: true,
      description:
        "Named after Nelson Mandela, this comprehensive university is committed to excellent teaching, research, and engagement for a sustainable future.",
      website: "https://www.mandela.ac.za",
      applicationStartDate: "2025-04-01T00:00:00.000Z",
      applicationEndDate: "2025-09-30T00:00:00.000Z",
      applicationUrl:
        "https://www.mandela.ac.za/study-at-mandela/application/apply-undergraduate",
      type: "Public",
    },
    {
      varsityId: "463ac136-f27b-46e8-b003-e2d6eb567420",
      name: "University of Fort Hare",
      alias: "ufh",
      avatar: "https://images.example.com/ufh_avatar.png",
      banner: "https://images.example.com/ufh_banner.png",
      location: "Alice, Eastern Cape",
      hue: "#654321",
      isPublic: true,
      description:
        "A historic public university that was once a key institution for higher education for black Africans, known for its political legacy and humanities programs.",
      website: "https://www.ufh.ac.za",
      applicationStartDate: "2025-06-01T00:00:00.000Z",
      applicationEndDate: "2025-10-31T00:00:00.000Z",
      applicationUrl: "https://www.ufh.ac.za/enrol/applications/how-to-apply",
      type: "Public",
    },
    {
      varsityId: "4b1885b3-58e6-437c-8a0b-83ca12bdf620",
      name: "Durban University of Technology",
      alias: "dut",
      avatar: "https://images.example.com/dut_avatar.png",
      banner: "https://images.example.com/dut_banner.png",
      location: "Durban, KwaZulu-Natal",
      hue: "#FF8C00",
      isPublic: true,
      description:
        "A University of Technology focused on practical and career-oriented qualifications in engineering, science, management, and design.",
      website: "https://www.dut.ac.za",
      applicationStartDate: "2025-04-01T00:00:00.000Z",
      applicationEndDate: "2025-09-30T00:00:00.000Z",
      applicationUrl:
        "https://www.dut.ac.za/study_at_dut/general_application_information/",
      type: "Public",
    },
    {
      varsityId: "672edc6e-50c7-4695-b5da-4dfd2da81a52",
      name: "University of Cape Town",
      alias: "uct",
      avatar: "https://images.example.com/uct_avatar.png",
      banner: "https://images.example.com/uct_banner.png",
      location: "Cape Town, Western Cape",
      hue: "#0047AB",
      isPublic: true,
      description:
        "Consistently ranked as the top university in South Africa and Africa, UCT is a globally recognised public research university known for academic excellence across all faculties.",
      website: "https://www.uct.ac.za",
      applicationStartDate: "2025-04-01T00:00:00.000Z",
      applicationEndDate: "2025-07-31T00:00:00.000Z",
      applicationUrl:
        "https://uct.ac.za/students/applications-apply-undergraduate-qualifications/application-procedure",
      type: "Public",
    },
    {
      varsityId: "7579e109-209c-43ba-b4a3-60188b4f8e67",
      name: "University of Pretoria",
      alias: "up",
      avatar: "https://images.example.com/up_avatar.png",
      banner: "https://images.example.com/up_banner.png",
      location: "Pretoria, Gauteng",
      hue: "#3CB371",
      isPublic: true,
      description:
        "One of South Africa's largest contact universities, offering extensive programmes and renowned for its faculties in Veterinary Science, Law, and Engineering.",
      website: "https://www.up.ac.za",
      applicationStartDate: "2025-04-01T00:00:00.000Z",
      applicationEndDate: "2025-06-30T00:00:00.000Z",
      applicationUrl: "https://www.up.ac.za/online-application",
      type: "Public",
    },
    {
      varsityId: "95999616-cb7c-4ee2-abcd-c9da81d785ad",
      name: "Sefako Makgatho Health Sciences University",
      alias: "smu",
      avatar: "https://images.example.com/smu_avatar.png",
      banner: "https://images.example.com/smu_banner.png",
      location: "Ga-Rankuwa, Gauteng",
      hue: "#483D8B",
      isPublic: true,
      description:
        "A dedicated health sciences university, focusing on providing health professional training and research to serve the African continent.",
      website: "https://www.smu.ac.za",
      applicationStartDate: "2025-04-02T00:00:00.000Z",
      applicationEndDate: "2025-07-31T00:00:00.000Z",
      applicationUrl: "https://www.smu.ac.za/study-at-smu/",
      type: "Public",
    },
    {
      varsityId: "9bf2a1f8-952e-4255-a31c-6d34b0ad1360",
      name: "University of the Free State",
      alias: "ufs",
      avatar: "https://images.example.com/ufs_avatar.png",
      banner: "https://images.example.com/ufs_banner.png",
      location: "Bloemfontein, Free State",
      hue: "#800000",
      isPublic: true,
      description:
        "A multi-campus institution with a diverse student body, focusing on high-quality education and research in the central region of South Africa.",
      website: "https://www.ufs.ac.za",
      applicationStartDate: "2025-04-01T00:00:00.000Z",
      applicationEndDate: "2025-09-30T00:00:00.000Z",
      applicationUrl: "https://www.ufs.ac.za/application-information",
      type: "Public",
    },
    {
      varsityId: "9c6fd71a-02a8-4bb4-ad52-f78135652643",
      name: "Stellenbosch University",
      alias: "su",
      avatar: "https://images.example.com/su_avatar.png",
      banner: "https://images.example.com/su_banner.png",
      location: "Stellenbosch, Western Cape",
      hue: "#A50024",
      isPublic: true,
      description:
        "Known for its beautiful campus, high academic standards, and strong research focus, particularly in medicine, engineering, and agriculture.",
      website: "https://www.sun.ac.za",
      applicationStartDate: "2025-04-01T00:00:00.000Z",
      applicationEndDate: "2025-07-31T00:00:00.000Z",
      applicationUrl: "https://www.su.ac.za/en/apply/undergrad/apply-0",
      type: "Public",
    },
    {
      varsityId: "a4148764-f80a-4753-bfee-f27714948ae4",
      name: "University of the Witwatersrand",
      alias: "wits",
      avatar: "https://images.example.com/wits_avatar.png",
      banner: "https://images.example.com/wits_banner.png",
      location: "Johannesburg, Gauteng",
      hue: "#4B0082",
      isPublic: true,
      description:
        "A leading research-intensive university situated in the economic hub of Johannesburg, known for strong faculties in Health Sciences, Engineering, and Law.",
      website: "https://www.wits.ac.za",
      applicationStartDate: "2025-03-01T00:00:00.000Z",
      applicationEndDate: "2025-09-30T00:00:00.000Z",
      applicationUrl: "https://www.wits.ac.za/undergraduate/apply-to-wits/",
      type: "Public",
    },
    {
      varsityId: "a519a174-6122-41e2-89a5-672bdcc843a9",
      name: "University of Johannesburg",
      alias: "uj",
      avatar: "https://images.example.com/uj_avatar.png",
      banner: "https://images.example.com/uj_banner.png",
      location: "Johannesburg, Gauteng",
      hue: "#F05E23",
      isPublic: true,
      description:
        "A leading comprehensive university focused on transformation and academic distinction, with a strong emphasis on technology and applied studies.",
      website: "https://www.uj.ac.za",
      applicationStartDate: "2025-04-01T00:00:00.000Z",
      applicationEndDate: "2025-10-31T00:00:00.000Z",
      applicationUrl: "https://www.uj.ac.za/admission-and-aid/applications/",
      type: "Public",
    },
    {
      varsityId: "ad6b0016-2ae6-414d-8bb8-40109ff2592b",
      name: "Cape Peninsula University of Technology",
      alias: "cput",
      avatar: "https://images.example.com/cput_avatar.png",
      banner: "https://images.example.com/cput_banner.png",
      location: "Cape Town, Western Cape",
      hue: "#191970",
      isPublic: true,
      description:
        "The largest university of technology in the Western Cape, offering a wide range of career-focused programs in applied sciences and engineering.",
      website: "https://www.cput.ac.za",
      applicationStartDate: "2025-05-01T00:00:00.000Z",
      applicationEndDate: "2025-09-30T00:00:00.000Z",
      applicationUrl: "https://www.cput.ac.za/study/how-to-apply",
      type: "Public",
    },
    {
      varsityId: "ec2c98ff-506f-42ce-9bf8-0e70cfa9542f",
      name: "North-West University",
      alias: "nwu",
      avatar: "https://images.example.com/nwu_avatar.png",
      banner: "https://images.example.com/nwu_banner.png",
      location: "Potchefstroom, Mahikeng, Vanderbijlpark",
      hue: "#008B8B",
      isPublic: true,
      description:
        "A multi-campus university known for its excellence in pharmacy, engineering, and agriculture, serving diverse communities across the North West province.",
      website: "https://www.nwu.ac.za",
      applicationStartDate: "2025-04-01T00:00:00.000Z",
      applicationEndDate: "2025-08-31T00:00:00.000Z",
      applicationUrl:
        "https://studies.nwu.ac.za/applications/online-application-steps",
      type: "Public",
    },
    {
      varsityId: "ecd72d53-3cc1-40cf-9a4f-312fa0f48b66",
      name: "University of KwaZulu-Natal",
      alias: "ukzn",
      avatar: "https://images.example.com/ukzn_avatar.png",
      banner: "https://images.example.com/ukzn_banner.png",
      location: "Durban & Pietermaritzburg, KZN",
      hue: "#008080",
      isPublic: true,
      description:
        "A multi-campus institution that is a major center for teaching and research, with a strong focus on African studies, health sciences, and commerce.",
      website: "https://ukzn.ac.za",
      applicationStartDate: "2025-04-01T00:00:00.000Z",
      applicationEndDate: "2025-09-30T00:00:00.000Z",
      applicationUrl:
        "https://ww1.applications.ukzn.ac.za/applications/online-applications/",
      type: "Public",
    },
    {
      varsityId: "f6f71dac-dd26-4b6a-884c-8cf5c8b055a2",
      name: "University of the Western Cape",
      alias: "uwc",
      avatar: "https://images.example.com/uwc_avatar.png",
      banner: "https://images.example.com/uwc_banner.png",
      location: "Cape Town (Bellville), Western Cape",
      hue: "#228B22",
      isPublic: true,
      description:
        "Recognized for its role in fighting oppression and known for strong programs in Dentistry, Law, and a commitment to socio-economic development.",
      website: "https://www.uwc.ac.za",
      applicationStartDate: "2025-04-01T00:00:00.000Z",
      applicationEndDate: "2025-09-30T00:00:00.000Z",
      applicationUrl: "https://www.uwc.ac.za/admission-and-financial-aid/apply",
      type: "Public",
    },
    {
      varsityId: "fdb75844-a4f5-49cf-83d2-8be75b75467e",
      name: "University of South Africa",
      alias: "unisa",
      avatar: "https://images.example.com/unisa_avatar.png",
      banner: "https://images.example.com/unisa_banner.png",
      location: "Pretoria, Gauteng (Headquarters)",
      hue: "#663399",
      isPublic: true,
      description:
        "The largest university in Africa and the only dedicated Open Distance e-Learning (ODeL) institution in South Africa, offering education remotely.",
      website: "https://www.unisa.ac.za",
      applicationStartDate: "2025-09-01T00:00:00.000Z",
      applicationEndDate: "2025-11-30T00:00:00.000Z",
      applicationUrl:
        "https://www.unisa.ac.za/sites/corporate/default/Apply-for-admission/Undergraduate-qualifications",
      type: "Public",
    },
  ],
  recommendedCourses: [
    {
      id: 1,
      name: "Bachelor of Science in Computer Science",
      university: "University of Example",
    },
    {
      id: 2,
      name: "Bachelor of Arts in History",
      university: "Sample State University",
    },
    { id: 3, name: "Bachelor of Engineering", university: "Tech Institute" },
    {
      id: 4,
      name: "Bachelor of Commerce",
      university: "University of Example",
    },
  ],
};

export const QualificationTabs = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCourses = studentData.recommendedCourses.filter(
    (course) =>
      course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.university.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <Tabs defaultValue="varsities" className="mt-6">
      <TabsList>
        <TabsTrigger value="varsities">Varsities</TabsTrigger>
        <TabsTrigger value="courses">Courses</TabsTrigger>
      </TabsList>
      <TabsContent value="varsities">
        <Card className="">
          <CardHeader>
            <CardTitle>Varsities you qualify for</CardTitle>
            <CardDescription>Based on your APS score</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {studentData.recommendedvarsities.map((uni) => (
                <VarsityCard key={uni.varsityId} varsity={uni} />
              ))}
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="courses">
        <Card className="">
          <CardHeader>
            <CardTitle>Courses You Might Be Interested In</CardTitle>
            <CardDescription>
              Based on your APS score and grades
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 transform text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search courses or varsities..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {filteredCourses.map((course) => (
                <Card className="border" key={course.id}>
                  <CardContent className="p-4">
                    <h3 className="mb-2 flex items-center font-semibold">
                      <BookOpen className="mr-2" />
                      {course.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {course.university}
                    </p>
                    <Button variant="outline" className="mt-2 w-full">
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            {filteredCourses.length === 0 && (
              <p className="mt-4 text-center text-muted-foreground">
                No courses found matching your search.
              </p>
            )}
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
};
