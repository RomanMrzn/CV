import Navbar from "./components/Navbar";
import Container from "./utils/Container";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
    

      <main className="flex-grow flex items-center justify-center">
        <Container>
          <div className="text-center px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Build Your Perfect Resume
            </h1>
            <p className="text-gray-700 text-lg sm:text-xl mb-8 max-w-2xl mx-auto">
              Our platform allows you to create professional, modern, and fully responsive resumes in minutes.  
              Choose from multiple templates, customize your information, and download a polished resume that stands out.
            </p>
            <a
              href="#templates"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-medium shadow-md hover:bg-blue-700 transition-colors"
            >
              Get Started
            </a>
          </div>
        </Container>
      </main>
    </div>
  );
}
