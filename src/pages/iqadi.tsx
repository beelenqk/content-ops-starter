import Head from 'next/head';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Trophy, Mail } from "lucide-react";
import { motion } from "framer-motion";

// Custom Horse icon since lucide-react doesn't have one
function HorseIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      width="24"
      height="24"
    >
      <path d="M22 6c0-1-1-2-3-2-1.5 0-2.5.5-3 1l-2 2H8L5 4c-.5-.5-1.5-1-3-1C1 3 0 4 0 5c0 2.5 2 4 4 4h2l1 2v9h3v-4h4v4h3v-9l1-2h2c2 0 4-1.5 4-4z" />
      <circle cx="19" cy="6" r="1" />
    </svg>
  );
}

export default function RuralHorseRacingWebsite() {
  return (
    <>
      <Head>
        <title>Iqadi Rural Horse Racing Association</title>
        <meta name="description" content="Preserving rural heritage, developing youth, and growing sustainable horse racing in KwaZulu-Natal." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="min-h-screen bg-gray-50 text-gray-800">
        {/* Hero Section */}
        <section className="bg-green-700 text-white py-20 px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Iqadi Rural Horse Racing Association
          </motion.h1>
          <p className="max-w-2xl mx-auto text-lg mb-6">
            Preserving rural heritage, developing youth, and growing sustainable horse racing in KwaZulu-Natal.
          </p>
          <Button className="rounded-2xl bg-white text-green-700 hover:bg-gray-100">
            Partner With Us
          </Button>
        </section>

        {/* About Section */}
        <section className="py-16 px-6 max-w-6xl mx-auto">
          <h2 className="text-3xl font-semibold mb-8 text-center">About Us</h2>
          <p className="text-center max-w-3xl mx-auto">
            Iqadi Rural Horse Racing Association is a community-driven organisation focused on rural horse racing development,
            youth skills transfer, cultural preservation, and economic empowerment through sport and tourism.
          </p>
        </section>

        {/* Programs Section */}
        <section className="py-16 px-6 bg-white">
          <h2 className="text-3xl font-semibold mb-10 text-center">Our Programmes</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-6 text-center">
                <HorseIcon className="mx-auto mb-4" />
                <h3 className="font-semibold text-xl mb-2">Horse Riding Development</h3>
                <p>Youth and community horse riding training programmes in rural schools.</p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-6 text-center">
                <Trophy className="mx-auto mb-4" />
                <h3 className="font-semibold text-xl mb-2">Rural Racing Events</h3>
                <p>Provincial and local horse racing events promoting tourism and culture.</p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-6 text-center">
                <Users className="mx-auto mb-4" />
                <h3 className="font-semibold text-xl mb-2">Community Development</h3>
                <p>Job creation, mentorship, and skills development through sport.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 px-6 bg-green-100 text-center">
          <h2 className="text-3xl font-semibold mb-4">Support & Partnerships</h2>
          <p className="max-w-2xl mx-auto mb-6">
            We welcome partnerships, sponsorships, and CSI collaborations aligned with rural development and sport.
          </p>
          <Button className="rounded-2xl bg-green-700 text-white hover:bg-green-800">
            Get In Touch
          </Button>
        </section>

        {/* Footer */}
        <footer className="py-8 px-6 bg-gray-900 text-gray-300 text-center">
          <Mail className="mx-auto mb-2" />
          <p>Contact: info@iqadiracing.org</p>
          <p className="text-sm mt-2">&copy; {new Date().getFullYear()} Iqadi Rural Horse Racing Association</p>
        </footer>
      </div>
    </>
  );
}
