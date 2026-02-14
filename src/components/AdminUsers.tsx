"use client";

import { useState } from "react";
import useSWR from "swr";
import { Card } from "./Card";
import { Button } from "./Button";
import { FormInput } from "./FormInput";
import { FormSelect } from "./FormSelect";
import { Pagination } from "./Pagination";
import { Loading } from "./Loading";
import { EmptyState } from "./EmptyState";
import { motion } from "framer-motion";
import { UserType, PaginatedResponse } from "@/types";
import toast from "react-hot-toast";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function AdminUsers() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  const { data, error, isLoading, mutate } = useSWR<
    PaginatedResponse<UserType>
  >(
    `/api/users?page=${page}&pageSize=10${search ? `&search=${search}` : ""}`,
    fetcher,
  );

  const users = data?.data || [];
  const pagination = data?.pagination;

  const handleRoleChange = async (userId: string, newRole: string) => {
    setIsUpdating(true);
    try {
      const res = await fetch(`/api/users/${userId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ role: newRole }),
      });

      if (!res.ok) {
        throw new Error("Failed to update user role");
      }

      toast.success("User role updated successfully");
      mutate();
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Something went wrong";
      toast.error(errorMessage);
    } finally {
      setIsUpdating(false);
    }
  };

  if (isLoading) {
    return <Loading message="Loading users..." />;
  }

  return (
    <div>
      {/* Search */}
      <Card className="mb-6 p-6">
        <FormInput
          placeholder="Search users by name or email..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </Card>

      {/* Users List */}
      {users.length > 0 ? (
        <>
          <div className="space-y-4 mb-8">
            {users.map((user, index) => (
              <motion.div
                key={user._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Card className="p-4 md:p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {user.firstName} {user.lastName}
                      </h3>
                      <p className="text-sm text-gray-600">{user.email}</p>
                      <p className="text-sm text-gray-600">{user.phone}</p>
                    </div>
                    <FormSelect
                      options={[
                        { value: "user", label: "User" },
                        { value: "admin", label: "Admin" },
                      ]}
                      value={user.role}
                      onChange={(e) =>
                        handleRoleChange(user._id!, e.target.value)
                      }
                      disabled={isUpdating}
                    />
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {pagination && (
            <Pagination
              pagination={pagination}
              onPageChange={setPage}
              isLoading={isLoading}
            />
          )}
        </>
      ) : (
        <EmptyState
          icon="👥"
          title="No users found"
          description="No users matching your search."
        />
      )}
    </div>
  );
}
