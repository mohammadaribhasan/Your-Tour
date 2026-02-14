"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { motion } from "framer-motion";

export default function Home() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();

  const features = [
    {
      icon: "📅",
      title: "Easy Booking",
      description: "Book appointments with doctors in just a few clicks",
    },
    {
      icon: "📋",
      title: "Manage Appointments",
      description: "View, edit, and cancel your appointments anytime",
    },
    {
      icon: "👨‍⚕️",
      title: "Expert Doctors",
      description: "Access to qualified healthcare professionals",
    },
    {
      icon: "🔐",
      title: "Secure & Private",
      description: "Your health information is safe with us",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Book Your Doctor Appointment Online
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Quick, easy, and secure appointment booking system
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              {isAuthenticated ? (
                <>
                  <Button
                    size="lg"
                    variant="secondary"
                    onClick={() => router.push("/appointments")}
                  >
                    View Appointments
                  </Button>
                  {user?.role === "admin" && (
                    <Button
                      size="lg"
                      variant="ghost"
                      onClick={() => router.push("/admin")}
                    >
                      Admin Dashboard
                    </Button>
                  )}
                </>
              ) : (
                <>
                  <Button
                    size="lg"
                    variant="secondary"
                    onClick={() => router.push("/register")}
                  >
                    Get Started
                  </Button>
                  <Button
                    size="lg"
                    variant="ghost"
                    onClick={() => router.push("/login")}
                  >
                    Login
                  </Button>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-center mb-12"
          >
            Why Choose MediCare?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="text-center h-full">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-4xl font-bold text-primary-600 mb-2">
                10k+
              </div>
              <p className="text-gray-600">Successful Bookings</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="text-4xl font-bold text-primary-600 mb-2">
                500+
              </div>
              <p className="text-gray-600">Expert Doctors</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="text-4xl font-bold text-primary-600 mb-2">
                4.8/5
              </div>
              <p className="text-gray-600">Average Rating</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg p-12 text-center text-white"
            >
              <h2 className="text-3xl font-bold mb-4">
                Start Booking Your Appointment Today
              </h2>
              <p className="text-primary-100 mb-8 max-w-2xl mx-auto">
                Join thousands of patients who trust MediCare for their
                healthcare needs.
              </p>
              <Button
                size="lg"
                variant="secondary"
                onClick={() => router.push("/register")}
              >
                Create Account Now
              </Button>
            </motion.div>
          </div>
        </section>
      )}
    </div>
  );
}
