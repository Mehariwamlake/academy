import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, School, FileText } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { ScholarForm } from '@/features/home/components/scholarForm';

export default function ScholarshipPage() {
    return (
        <div className="container mx-auto px-6 lg:px-16 py-12 space-y-24">
            {/* Hero Section */}
            <section className="text-center max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
                    Unlock Your Future with a <span className="text-green-500">Tech Vision Scholarship</span>
                </h1>
                <p className="text-gray-600 dark:text-gray-300 text-lg md:text-xl mb-6">
                    We are awarding scholarships to help ambitious learners gain access to top-tier tech education.
                </p>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white">
                            Apply Now
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px] ">
                        <DialogHeader>
                            <DialogTitle className='text-center'>ScholarShip Form</DialogTitle>
                            <DialogDescription>
                                Fill this form and Click submit when you are done.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">

                            <ScholarForm />

                        </div>

                    </DialogContent>
                </Dialog>

            </section>

            {/* Eligibility Criteria */}
            <section>
                <h2 className="text-2xl font-semibold text-center mb-10 text-gray-800 dark:text-white">
                    Who Can Apply?
                </h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        "Aspiring developers with no prior access to tech education.",
                        "Students currently enrolled in universities or bootcamps.",
                        "Anyone passionate about building a career in tech.",
                    ].map((text, idx) => (
                        <Card key={idx} className="bg-white dark:bg-[#1e1e2e] shadow-md">
                            <CardHeader>
                                <CardTitle className="text-green-500">
                                    <CheckCircle className="w-6 h-6 mb-2" />
                                    Eligibility
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="text-gray-600 dark:text-gray-300">
                                {text}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Benefits Section */}
            <section>
                <h2 className="text-2xl font-semibold text-center mb-10 text-gray-800 dark:text-white">
                    What You all Get
                </h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        {
                            title: "Full Course Access",
                            description: "Access all premium tech courses and learning paths.",
                            icon: School,
                        },
                        {
                            title: "1-on-1 Mentorship",
                            description: "Guidance from experienced instructors and developers.",
                            icon: FileText,
                        },
                        {
                            title: "Certificate of Completion",
                            description: "Earn certificates to showcase your achievements.",
                            icon: CheckCircle,
                        },
                    ].map(({ title, description, icon: Icon }, idx) => (
                        <Card key={idx} className="bg-white dark:bg-[#1e1e2e] shadow-md">
                            <CardHeader>
                                <CardTitle className="text-green-500 flex items-center gap-2">
                                    <Icon className="w-6 h-6" /> {title}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="text-gray-600 dark:text-gray-300">
                                {description}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Application Process */}
            <section className="text-center max-w-3xl mx-auto">
                <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
                    How to Apply
                </h2>
                <ol className="text-left space-y-4 text-gray-700 dark:text-gray-300 list-decimal list-inside">
                    <li>Fill out the online scholarship application form.</li>
                    <li>Submit a short essay or video explaining your goals.</li>
                    <li>Wait for review — selected applicants will be notified via email.</li>
                </ol>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button className="mt-8 bg-green-500 hover:bg-green-600 text-white" size="lg">
                            Start Application
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Edit profile</DialogTitle>
                            <DialogDescription>
                                Make changes to your profile here. Click save when you are done.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">

                            <ScholarForm />

                        </div>

                    </DialogContent>
                </Dialog>

            </section>
        </div>
    );
}
