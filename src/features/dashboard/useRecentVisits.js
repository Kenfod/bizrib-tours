import { useQuery } from "@tanstack/react-query";
import { subDays } from "date-fns";
import { useSearchParams } from "react-router-dom";
import { getVisitsAfterDate } from "../../services/apiBookings";

export function useRecentVisits() {
  const [searchParams] = useSearchParams();

  const numDays = !searchParams.get("last")
    ? 7
    : Number(searchParams.get("last"));
  const queryDate = subDays(new Date(), numDays).toISOString();

  const { isLoading, data: visits } = useQuery({
    queryFn: () => getVisitsAfterDate(queryDate),
    queryKey: ["visits", `last-${numDays}`],
  });

  const confirmedVisits = visits?.filter(
    (visit) => visit.status === "on-tour" || visit.status === "completed",
  );

  const onTourVisits = visits?.filter((visit) => visit.status === "on-tour");

  return { isLoading, visits, confirmedVisits, onTourVisits, numDays };
}
