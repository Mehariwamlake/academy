
import Image from 'next/image';

export default function AboutUsComponent() {
  return (
    <div className="bg-gray-50 py-12 px-6 lg:px-16">
      {/* Header Section */}
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">About Us</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Welcome to our e-learning platform, where we are committed to empowering aspiring software engineers with the knowledge and skills they need to succeed. Our mission is to bridge the gap between education and industry needs.
        </p>
      </section>

      {/* Mission Section */}
      <section className="mb-12">
        <h2 className="text-3xl font-semibold text-gray-800 mb-4">Our Mission</h2>
        <p className="text-gray-600">
          Our mission is to make high-quality software engineering education accessible to everyone, regardless of background or location. We believe in a practical, hands-on approach to learning that prepares our students for real-world challenges.
        </p>
      </section>

      {/* Values Section */}
      <section className="mb-12">
        <h2 className="text-3xl font-semibold text-gray-800 mb-4">Our Values</h2>
        <ul className="list-disc list-inside text-gray-600 space-y-2">
          <li><strong>Innovation:</strong> We strive to continuously improve and innovate in the field of education.</li>
          <li><strong>Accessibility:</strong> Education should be available to everyone, regardless of financial or social barriers.</li>
          <li><strong>Excellence:</strong> We are committed to maintaining a high standard of quality in our curriculum and resources.</li>
          <li><strong>Community:</strong> We believe in fostering a collaborative and supportive learning environment.</li>
        </ul>
      </section>

      {/* Team Section */}
      <section className="mb-12">
        <h2 className="text-3xl font-semibold text-gray-800 mb-4">Meet the Team</h2>
        <p className="text-gray-600 mb-8">
          Our team is made up of passionate educators, software engineers, and industry experts who are dedicated to delivering the best learning experience.
        </p>
        
        {/* Example Team Member Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <TeamMember name="Jane Doe" role="Co-Founder & CEO" image="/path/to/jane-image.jpg" />
          <TeamMember name="John Smith" role="Head of Curriculum" image="/path/to/john-image.jpg" />
          <TeamMember name="Alice Johnson" role="Software Engineer" image="/path/to/alice-image.jpg" />
          <TeamMember name="Mark Brown" role="Marketing Lead" image="/path/to/mark-image.jpg" />
        </div>
      </section>
    </div>
  );
}

// Team Member Card Component
interface TeamMemberProps {
  name: string;
  role: string;
  image: string;
}

function TeamMember({ name, role, image }: TeamMemberProps) {
  return (
    <div className="text-center bg-white shadow-lg rounded-lg p-4">
      <Image src={image} alt={name} width={100} height={100} className="rounded-full mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
      <p className="text-gray-500">{role}</p>
    </div>
  );
}
