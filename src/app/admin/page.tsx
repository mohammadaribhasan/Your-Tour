"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { Loading } from "@/components/Loading";
import { motion } from "framer-motion";
import AdminAppointments from "@/components/AdminAppointments";
import AdminUsers from "@/components/AdminUsers";

export default function AdminPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<"appointments" | "users">(
    "appointments",
  );

  useEffect(() => {
    if (!authLoading && (!isAuthenticated || user?.role !== "admin")) {
      router.push("/");
    }
  }, [authLoading, isAuthenticated, user, router]);

  if (authLoading || isLoading(authLoading)) {
    return <Loading message="Loading admin panel..." />;
  }

  if (!isAuthenticated || user?.role !== "admin") {
    return null;
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Admin Dashboard
            </h1>
            <p className="text-gray-600 mt-2">Manage appointments and users</p>
          </div>

          {/* Tabs */}
          <Card className="mb-6">
            <div className="flex gap-2">
              <Button
                variant={activeTab === "appointments" ? "primary" : "ghost"}
                onClick={() => setActiveTab("appointments")}
              >
                Appointments
              </Button>
              <Button
                variant={activeTab === "users" ? "primary" : "ghost"}
                onClick={() => setActiveTab("users")}
              >
                Users
              </Button>
            </div>
          </Card>

          {/* Tab Content */}
          {activeTab === "appointments" && <AdminAppointments />}
          {activeTab === "users" && <AdminUsers />}
        </motion.div>
      </div>
    </div>
  );
}

function isLoading(value: any) {
  return value;
}
