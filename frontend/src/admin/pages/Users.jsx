import { useEffect, useMemo, useState } from "react";
import { getAllUsers, updateUserRole } from "../../services/userService";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submittingId, setSubmittingId] = useState(null);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  async function fetchUsers() {
    try {
      setLoading(true);
      setError("");

      const response = await getAllUsers();
      setUsers(response.users || []);
    } catch (err) {
      setError(err.message || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  async function handleRoleChange(userId, newRole) {
    try {
      setSubmittingId(userId);
      setError("");

      await updateUserRole(userId, { role: newRole });

      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user._id === userId ? { ...user, role: newRole } : user
        )
      );
    } catch (err) {
      setError(err.message || "Failed to update user role");
    } finally {
      setSubmittingId(null);
    }
  }

  const filteredUsers = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return users.filter((user) => {
      const matchesSearch =
        !query ||
        user.name?.toLowerCase().includes(query) ||
        user.email?.toLowerCase().includes(query);

      const matchesRole =
        roleFilter === "all" || user.role?.toLowerCase() === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [users, searchTerm, roleFilter]);

  if (loading) {
    return (
      <div className="rounded-2xl border border-[#e3e1ec] bg-white p-6 text-[#5a5c7d]">
        Loading users...
      </div>
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-[#e3e1ec] bg-white p-6 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#1b1f52]">Users</h2>
          <p className="mt-1 text-sm text-[#5a5c7d]">
            Search users, filter by role, and promote users to staff.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 lg:w-auto lg:flex-row">
          <input
            type="text"
            placeholder="Search by name or email"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-[#e3e1ec] bg-white px-4 py-3 text-sm text-[#1b1f52] outline-none transition focus:border-[#1b1f52] lg:min-w-[280px]"
          />

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="rounded-xl border border-[#e3e1ec] bg-white px-4 py-3 text-sm text-[#1b1f52] outline-none transition focus:border-[#1b1f52]"
          >
            <option value="all">All Roles</option>
            <option value="admin">Admin</option>
            <option value="staff">Staff</option>
            <option value="student">Student</option>
          </select>
        </div>
      </div>

      {error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      ) : null}

      <div className="overflow-hidden rounded-2xl border border-[#e3e1ec] bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-[#e3e1ec] px-6 py-4">
          <h3 className="text-lg font-semibold text-[#1b1f52]">All Users</h3>
          <span className="text-sm text-[#5a5c7d]">
            {filteredUsers.length} result{filteredUsers.length !== 1 ? "s" : ""}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-[#f8fafc]">
              <tr className="text-left text-sm text-[#5a5c7d]">
                <th className="px-6 py-4 font-semibold">Name</th>
                <th className="px-6 py-4 font-semibold">Email</th>
                <th className="px-6 py-4 font-semibold">Role</th>
                <th className="px-6 py-4 font-semibold">Team</th>
                <th className="px-6 py-4 font-semibold">Created</th>
                <th className="px-6 py-4 font-semibold">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    className="px-6 py-10 text-center text-sm text-[#5a5c7d]"
                  >
                    No users found.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr
                    key={user._id}
                    className="border-t border-[#fdeef3] text-sm text-[#1b1f52]"
                  >
                    <td className="px-6 py-4 font-medium">{user.name || "-"}</td>
                    <td className="px-6 py-4">{user.email || "-"}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex rounded-full bg-[#fdeef3] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#1b1f52]">
                        {user.role || "-"}
                      </span>
                    </td>
                    <td className="px-6 py-4">{user.team?.name || "-"}</td>
                    <td className="px-6 py-4">
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString()
                        : "-"}
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={user.role || "student"}
                        onChange={(e) =>
                          handleRoleChange(user._id, e.target.value)
                        }
                        disabled={submittingId === user._id}
                        className="rounded-lg border border-[#e3e1ec] bg-white px-3 py-2 text-sm text-[#1b1f52] outline-none transition focus:border-[#1b1f52] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <option value="admin">Admin</option>
                        <option value="staff">Staff</option>
                        <option value="student">Student</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default Users;