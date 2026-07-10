import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AdminPage() {
  const { data, error } = await supabase
    .from("participants")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <div className="rounded-xl bg-white p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-red-600">
            Error Loading Participants
          </h2>

          <p className="mt-2 text-gray-600">{error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
              Ignite For Impact
            </h1>

            <p className="mt-1 text-gray-500">
              Participants Dashboard
            </p>
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-orange-500 to-red-600 px-6 py-4 text-white shadow-lg">
            <p className="text-sm opacity-90">
              Total Registrations
            </p>

            <h2 className="text-3xl font-bold">
              {data?.length ?? 0}
            </h2>
          </div>
        </div>

        {data.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center shadow-xl">
            <h2 className="text-2xl font-semibold text-gray-700">
              No Participants Yet
            </h2>

            <p className="mt-2 text-gray-500">
              Registrations will appear here once people begin signing up.
            </p>
          </div>
        ) : (
          <>
            {/* Desktop */}
            <div className="hidden overflow-hidden rounded-2xl bg-white shadow-xl md:block">
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-gradient-to-r from-orange-500 to-red-600 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left">#</th>
                      <th className="px-6 py-4 text-left">Name</th>
                      <th className="px-6 py-4 text-left">Age</th>
                      <th className="px-6 py-4 text-left">Gender</th>
                      <th className="px-6 py-4 text-left">Parish</th>
                      <th className="px-6 py-4 text-left">Phone</th>
                      <th className="px-6 py-4 text-left">Registered</th>
                    </tr>
                  </thead>

                  <tbody>
                    {data.map((participant, index) => (
                      <tr
                        key={participant.id}
                        className="border-b transition hover:bg-orange-50"
                      >
                        <td className="px-6 py-4">{index + 1}</td>

                        <td className="px-6 py-4 font-semibold">
                          {participant.full_name}
                        </td>

                        <td className="px-6 py-4">
                          {participant.age}
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-sm font-medium ${
                              participant.gender === "Male"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-pink-100 text-pink-700"
                            }`}
                          >
                            {participant.gender}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          {participant.parish}
                        </td>

                        <td className="px-6 py-4">
                          {participant.phone}
                        </td>

                        <td className="px-6 py-4 text-sm text-gray-500">
                          {new Date(
                            participant.created_at
                          ).toLocaleString("en-NG", {
                            dateStyle: "medium",
                            timeStyle: "short",
                          })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile */}
            <div className="space-y-4 md:hidden">
              {data.map((participant, index) => (
                <div
                  key={participant.id}
                  className="rounded-2xl bg-white p-5 shadow-lg"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-lg font-bold">
                      {participant.full_name}
                    </h3>

                    <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-600">
                      #{index + 1}
                    </span>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Age</span>
                      <span>{participant.age}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-500">Gender</span>

                      <span
                        className={`rounded-full px-3 py-1 text-xs ${
                          participant.gender === "Male"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-pink-100 text-pink-700"
                        }`}
                      >
                        {participant.gender}
                      </span>
                    </div>

                    <div className="flex justify-between gap-4">
                      <span className="text-gray-500">
                        Parish
                      </span>

                      <span className="text-right">
                        {participant.parish}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-500">
                        Phone
                      </span>

                      <span>{participant.phone}</span>
                    </div>

                    <div className="border-t pt-3">
                      <p className="text-gray-500">
                        Registered
                      </p>

                      <p className="font-medium">
                        {new Date(
                          participant.created_at
                        ).toLocaleString("en-NG", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}